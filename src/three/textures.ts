import * as THREE from "three";
import { mulberry32 } from "./geometries";

type Draw = (c: CanvasRenderingContext2D, w: number, h: number) => void;

const cache = new Map<string, THREE.CanvasTexture>();

function make(key: string, w: number, h: number, draw: Draw, repeat = true, srgb = true) {
  const hit = cache.get(key);
  if (hit) return hit;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  if (repeat) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  }
  tex.anisotropy = 4;
  cache.set(key, tex);
  return tex;
}

export const shingleTexture = () =>
  make("shingle", 256, 256, (c, w, h) => {
    c.fillStyle = "#5e3326";
    c.fillRect(0, 0, w, h);
    const rows = 8,
      cols = 6,
      th = h / rows,
      tw = w / cols,
      rnd = mulberry32(7);
    for (let r = rows - 1; r >= 0; r--) {
      for (let i = -1; i <= cols; i++) {
        const x = i * tw + (r % 2 ? tw / 2 : 0);
        const s = 150 + rnd() * 42;
        c.fillStyle = `rgb(${s | 0},${(s * 0.56) | 0},${(s * 0.43) | 0})`;
        c.beginPath();
        c.moveTo(x, r * th - th * 0.2);
        c.lineTo(x + tw, r * th - th * 0.2);
        c.lineTo(x + tw, r * th + th * 0.7);
        c.quadraticCurveTo(x + tw / 2, r * th + th * 1.18, x, r * th + th * 0.7);
        c.closePath();
        c.fill();
        c.strokeStyle = "rgba(60,28,18,.5)";
        c.lineWidth = 2;
        c.stroke();
      }
    }
  });

export const woodTexture = () =>
  make("wood", 256, 256, (c, w, h) => {
    c.fillStyle = "#b8804f";
    c.fillRect(0, 0, w, h);
    const rnd = mulberry32(11);
    for (let i = 0; i < 70; i++) {
      c.strokeStyle = `rgba(${rnd() > 0.5 ? "70,35,15" : "255,225,180"},${0.06 + rnd() * 0.14})`;
      c.lineWidth = 1 + rnd() * 2;
      const y = rnd() * h;
      c.beginPath();
      c.moveTo(0, y);
      c.bezierCurveTo(w * 0.3, y + rnd() * 6 - 3, w * 0.7, y + rnd() * 6 - 3, w, y);
      c.stroke();
    }
    c.strokeStyle = "rgba(60,30,12,.35)";
    c.lineWidth = 2;
    for (let y = 0; y < h; y += 64) {
      c.beginPath();
      c.moveTo(0, y);
      c.lineTo(w, y);
      c.stroke();
    }
  });

export const stuccoTexture = () =>
  make("stucco", 128, 128, (c, w, h) => {
    c.fillStyle = "#fff4de";
    c.fillRect(0, 0, w, h);
    const rnd = mulberry32(3);
    for (let i = 0; i < 1400; i++) {
      c.fillStyle = rnd() > 0.5 ? "rgba(185,130,84,.07)" : "rgba(255,255,255,.35)";
      c.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1 + rnd() * 2);
    }
  });

export const rockTexture = () =>
  make("rock", 256, 256, (c, w, h) => {
    c.fillStyle = "#eadbcb";
    c.fillRect(0, 0, w, h);
    const rnd = mulberry32(19);
    for (let i = 0; i < 70; i++) {
      const g = c.createRadialGradient(rnd() * w, rnd() * h, 2, rnd() * w, rnd() * h, 30 + rnd() * 30);
      const dark = rnd() > 0.4;
      g.addColorStop(0, dark ? "rgba(90,55,40,.28)" : "rgba(255,240,220,.3)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
    }
    c.strokeStyle = "rgba(70,40,30,.3)";
    c.lineWidth = 1.5;
    for (let i = 0; i < 18; i++) {
      c.beginPath();
      let x = rnd() * w,
        y = rnd() * h;
      c.moveTo(x, y);
      for (let k = 0; k < 4; k++) {
        x += rnd() * 40 - 20;
        y += rnd() * 40 - 10;
        c.lineTo(x, y);
      }
      c.stroke();
    }
  });

export const stripeTexture = (a: string, b: string, n = 6) =>
  make(`stripe-${a}-${b}-${n}`, 192, 16, (c, w, h) => {
    for (let i = 0; i < n; i++) {
      c.fillStyle = i % 2 ? b : a;
      c.fillRect((i * w) / n, 0, w / n + 1, h);
    }
  }, false);

export const glowTexture = () =>
  make("glow", 128, 128, (c, w, h) => {
    const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.25, "rgba(255,255,255,.55)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  }, false);

export const moonTexture = () =>
  make("moon", 128, 128, (c, w, h) => {
    c.fillStyle = "#fff4d6";
    c.beginPath();
    c.arc(w / 2, h / 2, w * 0.36, 0, Math.PI * 2);
    c.fill();
    c.globalCompositeOperation = "destination-out";
    c.beginPath();
    c.arc(w / 2 + w * 0.15, h / 2 - h * 0.06, w * 0.33, 0, Math.PI * 2);
    c.fill();
  }, false);

export function signTexture(text: string) {
  const key = `sign-${text}`;
  const had = cache.has(key);
  const draw: Draw = (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.font = '400 96px Pacifico, "Brush Script MT", cursive';
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillStyle = "rgba(90,45,20,.6)";
    c.fillText(text, w / 2 + 3, h / 2 + 5);
    c.fillStyle = "#ffe2a0";
    c.fillText(text, w / 2, h / 2);
  };
  const tex = make(key, 512, 160, draw, false);
  if (!had && typeof document !== "undefined" && document.fonts) {
    document.fonts
      .load('400 96px "Pacifico"')
      .then(() => {
        const canvas = tex.image as HTMLCanvasElement;
        draw(canvas.getContext("2d")!, canvas.width, canvas.height);
        tex.needsUpdate = true;
      })
      .catch(() => undefined);
  }
  return tex;
}
