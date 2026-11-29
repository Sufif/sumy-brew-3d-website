import { useMemo } from "react";
import { G, mulberry32 } from "./geometries";
import { M } from "./materials";
import { InstancedBits, type Bit } from "./InstancedBits";

export type Exclusion = { x: number; z: number; r: number } | { x: number; z: number; w: number; d: number };

export const DOME = 0.17;
export const CONTENT_Y = 0.12;

export function rimNoise(theta: number, seed: number) {
  return (
    1 +
    0.07 * Math.sin(3 * theta + seed) +
    0.045 * Math.sin(5 * theta + seed * 2.3) +
    0.025 * Math.sin(9 * theta + seed * 4.1)
  );
}

/** Ground height (relative to the island content group) for a point on the grass dome. */
export function groundY(x: number, z: number, R: number) {
  const r = Math.hypot(x, z) / R;
  return DOME * Math.sqrt(Math.max(0, 1 - r * r)) - CONTENT_Y;
}

export function isBlocked(x: number, z: number, ex: Exclusion[]) {
  return ex.some((e) =>
    "r" in e
      ? Math.hypot(x - e.x, z - e.z) < e.r
      : Math.abs(x - e.x) < e.w / 2 && Math.abs(z - e.z) < e.d / 2
  );
}

const FLOWER_COLORS = ["#f6a9c0", "#ffd1dc", "#ffffff", "#b7a3e8", "#9db8f2", "#ffe08a", "#f7b6a0"];
const GRASS_COLORS = ["#6f9f4c", "#7fae58", "#5d8f45", "#8dbb62"];

interface FloraProps {
  seed: number;
  radius: number;
  exclude?: Exclusion[];
  flowers?: number;
  tufts?: number;
  lavender?: number;
}

/** Instanced flowers, grass tufts and lavender scattered across an island top. */
export function Flora({ seed, radius, exclude = [], flowers = 60, tufts = 100, lavender = 0 }: FloraProps) {
  const data = useMemo(() => {
    const rnd = mulberry32(seed * 97 + 5);
    const pick = (n: number, minF: number, maxF: number) => {
      const out: { x: number; z: number; g: number }[] = [];
      let guard = 0;
      while (out.length < n && guard++ < n * 30) {
        const th = rnd() * Math.PI * 2;
        const rr = radius * rimNoise(th, seed) * (minF + (maxF - minF) * Math.sqrt(rnd()));
        const x = Math.cos(th) * rr;
        const z = Math.sin(th) * rr;
        if (isBlocked(x, z, exclude)) continue;
        out.push({ x, z, g: groundY(x, z, radius) });
      }
      return out;
    };
    const heads: Bit[] = [];
    const stems: Bit[] = [];
    pick(flowers, 0.3, 0.93).forEach((p) => {
      const h = 0.12 + rnd() * 0.16;
      stems.push({ p: [p.x, p.g + h / 2, p.z], s: [0.012, h, 0.012] });
      heads.push({
        p: [p.x, p.g + h, p.z],
        s: 0.04 + rnd() * 0.035,
        c: FLOWER_COLORS[Math.floor(rnd() * FLOWER_COLORS.length)],
      });
    });
    const blades: Bit[] = pick(tufts, 0.2, 0.95).map((p) => {
      const h = 0.14 + rnd() * 0.18;
      return {
        p: [p.x, p.g + h / 2, p.z],
        s: [0.035 + rnd() * 0.02, h * 0.8, 0.035 + rnd() * 0.02],
        r: [(rnd() - 0.5) * 0.3, rnd() * 3, (rnd() - 0.5) * 0.3],
        c: GRASS_COLORS[Math.floor(rnd() * GRASS_COLORS.length)],
      };
    });
    const spikes: Bit[] = [];
    pick(lavender, 0.45, 0.9).forEach((p) => {
      for (let k = 0; k < 5; k++) {
        const h = 0.25 + rnd() * 0.18;
        const ox = (rnd() - 0.5) * 0.18;
        const oz = (rnd() - 0.5) * 0.18;
        spikes.push({
          p: [p.x + ox, p.g + h / 2, p.z + oz],
          s: [0.03, h, 0.03],
          r: [(rnd() - 0.5) * 0.3, 0, (rnd() - 0.5) * 0.3],
          c: rnd() > 0.4 ? "#9d86d6" : "#7c9be0",
        });
      }
    });
    return { heads, stems, blades, spikes };
  }, [seed, radius, exclude, flowers, tufts, lavender]);

  return (
    <group>
      <InstancedBits geometry={G.sphereLow} material={M.flower} bits={data.heads} />
      <InstancedBits geometry={G.cylLow} material={M.leaf} bits={data.stems} />
      <InstancedBits geometry={G.cone} material={M.flower} bits={data.blades} />
      <InstancedBits geometry={G.cone} material={M.flower} bits={data.spikes} />
    </group>
  );
}
