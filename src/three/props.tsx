import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { G } from "./geometries";
import { M } from "./materials";
import { getQuality } from "./quality";

type V3 = [number, number, number];

export function GlowSprite({ position, size = 0.8 }: { position: V3; size?: number }) {
  return <sprite material={M.glowSprite} position={position} scale={[size, size, 1]} />;
}

export function Steam({ position, scale = 1, count = 3 }: { position: V3; scale?: number; count?: number }) {
  const ref = useRef<THREE.Group>(null);
  const motion = getQuality().motion;
  useFrame(({ clock }) => {
    const g = ref.current;
    if (!g) return;
    const t = clock.elapsedTime * motion;
    g.children.forEach((c, i) => {
      const p = (t * 0.22 + i / count) % 1;
      c.position.set(Math.sin(t * 1.3 + i * 2) * 0.03 * scale, p * 0.45 * scale, 0);
      c.scale.setScalar(Math.max(Math.sin(p * Math.PI) * 0.06 * scale, 0.0001));
    });
  });
  return (
    <group ref={ref} position={position}>
      {Array.from({ length: count }, (_, i) => (
        <mesh key={i} geometry={G.sphereLow} material={M.steam} />
      ))}
    </group>
  );
}

export function CottonTree({
  position,
  scale = 1,
  phase = 0,
  pink = false,
}: {
  position: V3;
  scale?: number;
  phase?: number;
  pink?: boolean;
}) {
  const ref = useRef<THREE.Group>(null);
  const motion = getQuality().motion;
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.z = Math.sin(clock.elapsedTime * 0.6 + phase) * 0.018 * motion;
  });
  const fluff = pink ? M.cottonPink : M.cotton;
  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh geometry={G.cyl} material={M.woodDark} scale={[0.1, 1.1, 0.1]} position={[0, 0.55, 0]} />
      <mesh geometry={G.cyl} material={M.woodDark} scale={[0.055, 0.62, 0.055]} position={[-0.19, 1.24, 0]} rotation={[0, 0, 0.62]} />
      <mesh geometry={G.cyl} material={M.woodDark} scale={[0.055, 0.62, 0.055]} position={[0.19, 1.24, 0]} rotation={[0, 0, -0.62]} />
      <mesh geometry={G.sphere} material={fluff} scale={0.5} position={[-0.45, 1.75, 0]} />
      <mesh geometry={G.sphere} material={fluff} scale={0.52} position={[0.45, 1.72, 0.02]} />
      <mesh geometry={G.sphere} material={fluff} scale={0.6} position={[0, 2.05, 0.05]} />
      <mesh geometry={G.sphere} material={fluff} scale={0.42} position={[0.05, 1.68, 0.32]} />
      <mesh geometry={G.sphere} material={fluff} scale={0.45} position={[0.1, 1.72, -0.32]} />
    </group>
  );
}

export function Chair({ position, rotation = 0 }: { position: V3; rotation?: number }) {
  const legs: [number, number][] = [
    [-0.13, -0.13],
    [0.13, -0.13],
    [-0.13, 0.13],
    [0.13, 0.13],
  ];
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh geometry={G.box} material={M.wood} scale={[0.32, 0.04, 0.32]} position={[0, 0.28, 0]} />
      {legs.map(([x, z], i) => (
        <mesh key={i} geometry={G.box} material={M.woodDark} scale={[0.035, 0.28, 0.035]} position={[x, 0.14, z]} />
      ))}
      {[-0.13, 0.13].map((x) => (
        <mesh key={x} geometry={G.box} material={M.woodDark} scale={[0.03, 0.34, 0.03]} position={[x, 0.46, -0.14]} />
      ))}
      {[0.38, 0.47, 0.56].map((y) => (
        <mesh key={y} geometry={G.box} material={M.wood} scale={[0.3, 0.04, 0.02]} position={[0, y, -0.14]} />
      ))}
    </group>
  );
}

/** Round café table with two chairs and a steaming cup. */
export function CafeSet({
  position,
  rotation = 0,
  pinkTop = false,
}: {
  position: V3;
  rotation?: number;
  pinkTop?: boolean;
}) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh geometry={G.cyl} material={pinkTop ? M.pink : M.wood} scale={[0.38, 0.04, 0.38]} position={[0, 0.5, 0]} />
      <mesh geometry={G.cyl} material={M.woodDark} scale={[0.04, 0.46, 0.04]} position={[0, 0.25, 0]} />
      <mesh geometry={G.cyl} material={M.woodDark} scale={[0.18, 0.03, 0.18]} position={[0, 0.015, 0]} />
      <mesh geometry={G.cyl} material={M.ceramic} scale={[0.12, 0.012, 0.12]} position={[0, 0.532, 0]} />
      <mesh geometry={G.cyl} material={M.ceramic} scale={[0.06, 0.07, 0.06]} position={[0, 0.575, 0]} />
      <mesh geometry={G.cyl} material={M.coffee} scale={[0.05, 0.004, 0.05]} position={[0, 0.612, 0]} />
      <mesh geometry={G.torus} material={M.ceramic} scale={0.035} position={[0.07, 0.58, 0]} />
      <Steam position={[0, 0.63, 0]} scale={0.8} />
      <Chair position={[-0.66, 0, 0]} rotation={Math.PI / 2} />
      <Chair position={[0.66, 0, 0.05]} rotation={-Math.PI / 2 - 0.1} />
    </group>
  );
}

export function PottedPlant({
  position,
  scale = 1,
  kind = "succulent",
}: {
  position: V3;
  scale?: number;
  kind?: "succulent" | "bush";
}) {
  return (
    <group position={position} scale={scale}>
      <mesh geometry={G.cyl} material={M.pot} scale={[0.17, 0.22, 0.17]} position={[0, 0.11, 0]} />
      <mesh geometry={G.cyl} material={M.pot} scale={[0.19, 0.04, 0.19]} position={[0, 0.23, 0]} />
      {kind === "succulent" ? (
        Array.from({ length: 9 }, (_, i) => (
          <group key={i} rotation={[0, (i / 9) * Math.PI * 2, 0]}>
            <mesh geometry={G.sphere} material={i % 2 ? M.leaf : M.leafDark} scale={[0.05, 0.17, 0.025]} position={[0.07, 0.36, 0]} rotation={[0, 0, -0.55]} />
          </group>
        ))
      ) : (
        <>
          <mesh geometry={G.sphere} material={M.leafDark} scale={0.2} position={[0, 0.4, 0]} />
          <mesh geometry={G.sphere} material={M.leaf} scale={0.15} position={[0.12, 0.35, 0.05]} />
          <mesh geometry={G.sphere} material={M.leaf} scale={0.14} position={[-0.1, 0.36, -0.06]} />
        </>
      )}
    </group>
  );
}

export function Lantern({ position, scale = 1, hang = false }: { position: V3; scale?: number; hang?: boolean }) {
  return (
    <group position={position} scale={scale}>
      {hang && <mesh geometry={G.cyl} material={M.gold} scale={[0.01, 0.3, 0.01]} position={[0, 0.3, 0]} />}
      <mesh geometry={G.cone} material={M.woodDark} scale={[0.1, 0.07, 0.1]} position={[0, 0.17, 0]} />
      <mesh geometry={G.cyl} material={M.lantern} scale={[0.065, 0.11, 0.065]} position={[0, 0.07, 0]} />
      <mesh geometry={G.cyl} material={M.woodDark} scale={[0.08, 0.02, 0.08]} position={[0, 0, 0]} />
      <GlowSprite position={[0, 0.07, 0]} size={0.55} />
    </group>
  );
}

export function WallLamp({ position, rotation = 0 }: { position: V3; rotation?: number }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh geometry={G.box} material={M.woodDark} scale={[0.03, 0.03, 0.14]} position={[0, 0.06, 0.07]} />
      <mesh geometry={G.cone} material={M.copper} scale={[0.07, 0.06, 0.07]} position={[0, 0.04, 0.15]} />
      <mesh geometry={G.sphere} material={M.lantern} scale={0.04} position={[0, -0.01, 0.15]} />
      <GlowSprite position={[0, -0.01, 0.17]} size={0.5} />
    </group>
  );
}

/** Arched, warmly glowing window. Origin = bottom centre, faces +z. */
export function ArchWindow({
  w,
  h,
  position,
  rotation = 0,
  sill = true,
}: {
  w: number;
  h: number;
  position: V3;
  rotation?: number;
  sill?: boolean;
}) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh geometry={G.box} material={M.wood} scale={[w + 0.11, h, 0.05]} position={[0, h / 2, 0]} />
      <mesh geometry={G.semi} material={M.wood} scale={[w / 2 + 0.055, w / 2 + 0.055, 1]} position={[0, h, 0]} />
      <mesh geometry={G.plane} material={M.window} scale={[w, h, 1]} position={[0, h / 2, 0.03]} />
      <mesh geometry={G.semi} material={M.window} scale={[w / 2, w / 2, 1]} position={[0, h, 0.03]} />
      <mesh geometry={G.box} material={M.wood} scale={[0.03, h + w / 2, 0.03]} position={[0, (h + w / 2) / 2, 0.045]} />
      <mesh geometry={G.box} material={M.wood} scale={[w, 0.03, 0.03]} position={[0, h * 0.55, 0.045]} />
      {sill && <mesh geometry={G.box} material={M.wood} scale={[w + 0.22, 0.05, 0.14]} position={[0, -0.02, 0.06]} />}
    </group>
  );
}

export function RoundWindow({ r, position, rotation = 0 }: { r: number; position: V3; rotation?: number }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh geometry={G.ring} material={M.wood} scale={r} />
      <mesh geometry={G.circle} material={M.window} scale={r} position={[0, 0, 0.0]} />
      <mesh geometry={G.box} material={M.wood} scale={[r * 2, 0.03, 0.03]} position={[0, 0, 0.02]} />
      <mesh geometry={G.box} material={M.wood} scale={[0.03, r * 2, 0.03]} position={[0, 0, 0.02]} />
    </group>
  );
}

/** Striped scalloped awning. Origin = wall attachment, extends toward +z. */
export function Awning({
  width,
  depth = 0.75,
  position,
  rotation = 0,
  tilt = 0.45,
  variant = "pink",
  stripes = 6,
}: {
  width: number;
  depth?: number;
  position: V3;
  rotation?: number;
  tilt?: number;
  variant?: "pink" | "gold";
  stripes?: number;
}) {
  const stripeMat = variant === "pink" ? M.awningPinkStripe : M.awningGoldStripe;
  const a = variant === "pink" ? M.awningPink : M.awningGold;
  const sw = width / stripes;
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <group rotation={[tilt, 0, 0]} position={[0, 0, depth / 2]}>
        <mesh geometry={G.box} material={stripeMat} scale={[width, 0.05, depth]} />
        {Array.from({ length: stripes }, (_, i) => (
          <mesh
            key={i}
            geometry={G.cyl}
            material={i % 2 ? M.awningCream : a}
            scale={[sw / 2, 0.05, sw / 2]}
            position={[-width / 2 + sw * (i + 0.5), 0, depth / 2]}
          />
        ))}
      </group>
    </group>
  );
}

export function SignPlaque({ position, scale = 1, rotation = 0 }: { position: V3; scale?: number; rotation?: number }) {
  return (
    <group position={position} scale={scale} rotation={[0, rotation, 0]}>
      <mesh geometry={G.box} material={M.wood} scale={[1.45, 0.48, 0.07]} />
      <mesh geometry={G.cyl} material={M.wood} scale={[0.24, 0.07, 0.24]} position={[-0.725, 0, 0]} rotation={[Math.PI / 2, 0, 0]} />
      <mesh geometry={G.cyl} material={M.wood} scale={[0.24, 0.07, 0.24]} position={[0.725, 0, 0]} rotation={[Math.PI / 2, 0, 0]} />
      <mesh geometry={G.plane} material={M.sign} scale={[1.4, 0.44, 1]} position={[0, 0, 0.04]} />
    </group>
  );
}
