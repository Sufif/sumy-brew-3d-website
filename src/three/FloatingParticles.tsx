import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { env } from "./env";
import { mulberry32 } from "./geometries";
import { getQuality } from "./quality";

const FIREFLY = new THREE.Color("#ffd27a");

const vert = /* glsl */ `
attribute float aPhase; attribute float aSize;
uniform float uTime; uniform float uPixel;
varying float vA;
void main(){
  vec3 p = position;
  float y = mod(p.y + uTime * 0.28 * (0.5 + aPhase), 22.0);
  p.y = y - 8.0;
  p.x += sin(uTime * 0.4 + aPhase * 20.0) * 0.6;
  p.z += cos(uTime * 0.3 + aPhase * 17.0) * 0.6;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aSize * uPixel / max(-mv.z, 1.0);
  vA = smoothstep(0.0, 3.0, y) * (1.0 - smoothstep(18.0, 22.0, y));
}`;

const frag = /* glsl */ `
uniform vec3 uColor; uniform float uOpacity;
varying float vA;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.05, d);
  gl_FragColor = vec4(uColor, a * vA * uOpacity);
}`;

/** Pollen/dust by day, fireflies by night. Animated entirely on the GPU. */
export function FloatingParticles() {
  const q = getQuality();
  const { size, viewport } = useThree();
  const { geo, mat } = useMemo(() => {
    const rnd = mulberry32(55);
    const n = q.particles;
    const pos = new Float32Array(n * 3);
    const phase = new Float32Array(n);
    const sz = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (rnd() - 0.5) * 50;
      pos[i * 3 + 1] = rnd() * 22;
      pos[i * 3 + 2] = -22 + rnd() * 38;
      phase[i] = rnd();
      sz[i] = 0.1 + rnd() * 0.2;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    g.setAttribute("aPhase", new THREE.BufferAttribute(phase, 1));
    g.setAttribute("aSize", new THREE.BufferAttribute(sz, 1));
    const m = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixel: { value: 1000 },
        uColor: { value: new THREE.Color("#fff0c8") },
        uOpacity: { value: 0.7 },
      },
      vertexShader: vert,
      fragmentShader: frag,
      transparent: true,
      depthWrite: false,
    });
    return { geo: g, mat: m };
  }, [q.particles]);

  useEffect(
    () => () => {
      geo.dispose();
      mat.dispose();
    },
    [geo, mat]
  );

  useFrame(({ clock }) => {
    mat.uniforms.uTime.value = clock.elapsedTime * q.motion;
    mat.uniforms.uPixel.value = size.height * viewport.dpr * 1.4;
    const n = env.night;
    (mat.uniforms.uColor.value as THREE.Color).set("#fff0c8").lerp(FIREFLY, n);
    mat.uniforms.uOpacity.value = 0.55 + 0.45 * n;
  });

  return <points geometry={geo} material={mat} frustumCulled={false} />;
}
