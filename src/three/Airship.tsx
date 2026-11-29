import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { G } from "./geometries";
import { M } from "./materials";
import { GlowSprite } from "./props";
import { getQuality } from "./quality";

type V3 = [number, number, number];

const Y_AXIS = new THREE.Vector3(0, 1, 0);

function Rope({ a, b }: { a: V3; b: V3 }) {
  const { pos, quat, len } = useMemo(() => {
    const va = new THREE.Vector3(...a);
    const vb = new THREE.Vector3(...b);
    const dir = vb.clone().sub(va);
    const length = dir.length();
    return {
      pos: va.clone().add(vb).multiplyScalar(0.5).toArray() as V3,
      quat: new THREE.Quaternion().setFromUnitVectors(Y_AXIS, dir.normalize()),
      len: length,
    };
  }, [a, b]);
  return <mesh geometry={G.cyl} material={M.rope} position={pos} quaternion={quat} scale={[0.014, len, 0.014]} />;
}

const ROPES: [V3, V3][] = [
  [[1.5, 1.11, 0.65], [1.1, 0.3, 0.476]],
  [[1.5, 1.11, -0.65], [1.1, 0.3, -0.476]],
  [[-1.5, 1.11, 0.65], [-1.1, 0.3, 0.476]],
  [[-1.5, 1.11, -0.65], [-1.1, 0.3, -0.476]],
  [[0.5, 0.97, 0.8], [0.45, 0.3, 0.668]],
  [[0.5, 0.97, -0.8], [0.45, 0.3, -0.668]],
  [[-0.5, 0.97, 0.8], [-0.45, 0.3, 0.668]],
  [[-0.5, 0.97, -0.8], [-0.45, 0.3, -0.668]],
];

function Propeller({ x, refProp }: { x: number; refProp: React.RefObject<THREE.Group | null> }) {
  return (
    <group position={[x, 0.32, 0]}>
      <group ref={refProp}>
        <mesh geometry={G.sphere} material={M.gold} scale={0.06} />
        {[0, 1, 2].map((i) => (
          <group key={i} rotation={[(i * Math.PI * 2) / 3, 0, 0]}>
            <mesh geometry={G.sphere} material={M.woodDark} scale={[0.025, 0.2, 0.065]} position={[0, 0.2, 0]} rotation={[0.4, 0, 0]} />
          </group>
        ))}
      </group>
    </group>
  );
}

/** The charming wooden airship: cream envelope with rope bands and a boat-like gondola. */
export function Airship() {
  const q = getQuality();
  const ref = useRef<THREE.Group>(null);
  const p1 = useRef<THREE.Group>(null);
  const p2 = useRef<THREE.Group>(null);

  useFrame(({ clock }, dt) => {
    const g = ref.current;
    if (!g) return;
    const t = clock.elapsedTime * q.motion;
    const A = 12;
    const B = 6;
    const phi = 1.15 + t * 0.04;
    g.position.set(A * Math.cos(phi), 6.9 + Math.sin(t * 0.7) * 0.25, -10 + B * Math.sin(phi));
    const dx = -A * Math.sin(phi);
    const dz = B * Math.cos(phi);
    g.rotation.set(Math.sin(t * 0.4) * 0.02, Math.atan2(-dz, dx), Math.sin(t * 0.5) * 0.03);
    const spin = Math.min(dt, 0.05) * 3 * (0.4 + 0.6 * q.motion);
    if (p1.current) p1.current.rotation.x += spin;
    if (p2.current) p2.current.rotation.x += spin;
  });

  return (
    <group ref={ref} scale={0.62}>
      {/* envelope */}
      <group position={[0, 1.9, 0]}>
        <mesh geometry={G.sphere} material={M.balloon} scale={[2.6, 1.25, 1.25]} />
        {[-1.9, -1.2, -0.45, 0.45, 1.2, 1.9].map((x) => {
          const r = 1.25 * Math.sqrt(1 - (x / 2.6) ** 2);
          return (
            <mesh key={x} geometry={G.torus} material={M.rope} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]} scale={[r * 1.012, r * 1.012, 0.9]} />
          );
        })}
        {[0, Math.PI / 3, (2 * Math.PI) / 3].map((a) => (
          <mesh key={a} geometry={G.torus} material={M.rope} rotation={[a, 0, 0]} scale={[2.62, 1.26, 1.26]} />
        ))}
        <mesh geometry={G.sphere} material={M.gold} scale={0.07} position={[0, 1.27, 0]} />
        <mesh geometry={G.cone} material={M.gold} scale={[0.05, 0.2, 0.05]} position={[0, 1.38, 0]} />
        <mesh geometry={G.sphere} material={M.gold} scale={0.06} position={[2.62, 0, 0]} />
        {/* tail */}
        <mesh geometry={G.cone} material={M.gold} rotation={[0, 0, Math.PI / 2]} scale={[0.1, 0.38, 0.1]} position={[-2.75, 0, 0]} />
        {[0, 1, 2, 3].map((i) => (
          <group key={i} position={[-2.35, 0, 0]} rotation={[(i * Math.PI) / 2, 0, 0]}>
            <mesh geometry={G.sphere} material={M.gold} scale={[0.34, 0.5, 0.03]} position={[-0.1, 0.55, 0]} rotation={[0, 0, 0.35]} />
          </group>
        ))}
      </group>

      {/* ropes */}
      {ROPES.map(([a, b], i) => (
        <Rope key={i} a={a} b={b} />
      ))}

      {/* gondola */}
      <mesh geometry={G.hullHalf} material={M.hull} scale={[1.5, 0.6, 0.7]} position={[0, 0.3, 0]} />
      <mesh geometry={G.torus} material={M.woodDark} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.3, 0]} scale={[1.5, 0.7, 1.3]} />
      <mesh geometry={G.circle} material={M.woodLight} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.17, 0]} scale={[1.38, 0.62, 1]} />
      <mesh geometry={G.torus} material={M.gold} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.2, 0]} scale={[1.4, 0.65, 0.5]} />

      {/* cabin */}
      <mesh geometry={G.cyl} material={M.wood} scale={[0.34, 0.4, 0.34]} position={[0, 0.38, 0]} />
      <mesh geometry={G.domeHalf} material={M.wood} scale={[0.37, 0.28, 0.37]} position={[0, 0.58, 0]} />
      <mesh geometry={G.cone} material={M.gold} scale={[0.03, 0.12, 0.03]} position={[0, 0.9, 0]} />
      <mesh geometry={G.circle} material={M.window} scale={0.09} position={[0.1, 0.42, 0.335]} rotation={[0, 0.3, 0]} />
      <mesh geometry={G.circle} material={M.window} scale={0.09} position={[-0.1, 0.42, 0.335]} rotation={[0, -0.3, 0]} />
      <mesh geometry={G.box} material={M.woodLight} scale={[0.14, 0.22, 0.02]} position={[0.34, 0.3, 0]} rotation={[0, Math.PI / 2, 0]} />

      {/* helm */}
      <group position={[0.85, 0.3, 0]}>
        <mesh geometry={G.cyl} material={M.woodDark} scale={[0.025, 0.25, 0.025]} position={[0, 0.12, 0]} />
        <mesh geometry={G.torus} material={M.wood} scale={0.1} position={[0, 0.3, 0]} rotation={[0, Math.PI / 2, 0]} />
      </group>

      {/* propellers */}
      <Propeller x={1.62} refProp={p1} />
      <Propeller x={-1.62} refProp={p2} />

      {/* keel fin */}
      <mesh geometry={G.sphere} material={M.gold} scale={[0.4, 0.03, 0.2]} position={[0.2, -0.32, 0]} />

      {/* lantern glow for night */}
      <GlowSprite position={[0, 0.5, 0]} size={1.6} />
    </group>
  );
}
