import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { env } from "./env";
import { getQuality } from "./quality";

const WINDOW_LIGHTS: [number, number, number][] = [
  [0, 1.7, 1.6],
  [2.7, 1.5, 0.2],
  [12, 2.2, -3.8],
  [-12.4, 1.9, -2.6],
  [-5, 9.2, -13.6],
];

/** Hemisphere + sun/moon key light (with shadows) + peach rim + warm window point lights. */
export function CafeLighting() {
  const q = getQuality();
  const hemi = useRef<THREE.HemisphereLight>(null);
  const key = useRef<THREE.DirectionalLight>(null);
  const rim = useRef<THREE.DirectionalLight>(null);
  const points = useRef<(THREE.PointLight | null)[]>([]);
  const count = q.mobile ? 3 : WINDOW_LIGHTS.length;

  useFrame(() => {
    const n = env.night * env.night * (3 - 2 * env.night);
    if (hemi.current) {
      hemi.current.color.copy(env.hemiSky);
      hemi.current.groundColor.copy(env.hemiGround);
      hemi.current.intensity = 0.8 - 0.2 * n;
    }
    if (key.current) {
      key.current.color.copy(env.keyColor);
      key.current.position.copy(env.keyPos);
      key.current.intensity = 1.7 - 1.05 * n + env.warm * 0.2 * (1 - n);
    }
    if (rim.current) {
      rim.current.color.copy(env.rimColor);
      rim.current.intensity = 0.6 - 0.3 * n;
    }
    points.current.forEach((p) => {
      if (p) p.intensity = 2 + 16 * n;
    });
  });

  return (
    <>
      <hemisphereLight ref={hemi} />
      <directionalLight
        ref={key}
        position={[-10, 12, 9]}
        castShadow={q.shadows}
        shadow-mapSize={[q.shadowMap, q.shadowMap]}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={9}
        shadow-camera-bottom={-7}
        shadow-camera-near={2}
        shadow-camera-far={50}
        shadow-bias={-0.0004}
        shadow-normalBias={0.04}
      />
      <directionalLight ref={rim} position={[-12, 6, -14]} />
      {WINDOW_LIGHTS.slice(0, count).map((p, i) => (
        <pointLight
          key={i}
          ref={(el) => {
            points.current[i] = el;
          }}
          position={p}
          color="#ffb36b"
          distance={13}
          decay={2}
        />
      ))}
    </>
  );
}
