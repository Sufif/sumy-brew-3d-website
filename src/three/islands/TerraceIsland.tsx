import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { Flora, type Exclusion } from "../flora";
import { G } from "../geometries";
import { M } from "../materials";
import { CafeSet, CottonTree, GlowSprite, Lantern, PottedPlant } from "../props";
import { getQuality } from "../quality";

const R = 3.4;
const PR = 1.7; // pillar radius
const BASE = 0.2;

/** Sky Terrace: glass-domed pavilion with striped canopy, railings, lanterns and tables. */
export function TerraceIsland() {
  const q = getQuality();
  const canopy = useMemo(() => new THREE.ConeGeometry(2.25, 0.75, 12, 1, true), []);
  useEffect(() => () => canopy.dispose(), [canopy]);
  const exclude = useMemo<Exclusion[]>(
    () => [
      { x: 0, z: 0, r: 2.1 },
      { x: -1.9, z: 2.2, r: 0.9 },
      { x: -2.5, z: -1.0, r: 0.5 },
      { x: 2.6, z: -0.8, r: 0.5 },
    ],
    []
  );

  const pillars = Array.from({ length: 6 }, (_, k) => (k * Math.PI) / 3);
  const rails = Array.from({ length: 6 }, (_, k) => k).filter((k) => k !== 1);

  return (
    <>
      <mesh geometry={G.cylHex} material={M.stone} scale={[2.0, BASE, 2.0]} position={[0, BASE / 2, 0]} rotation={[0, Math.PI / 6, 0]} />
      <mesh geometry={G.cylHex} material={M.woodLight} scale={[1.85, 0.02, 1.85]} position={[0, BASE + 0.01, 0]} rotation={[0, Math.PI / 6, 0]} />

      {pillars.map((a, i) => (
        <group key={i} position={[Math.cos(a) * PR, 0, Math.sin(a) * PR]}>
          <mesh geometry={G.cyl} material={M.cream} scale={[0.07, 1.5, 0.07]} position={[0, BASE + 0.75, 0]} />
          <mesh geometry={G.cyl} material={M.cream} scale={[0.11, 0.08, 0.11]} position={[0, BASE + 0.04, 0]} />
          <mesh geometry={G.cyl} material={M.cream} scale={[0.1, 0.07, 0.1]} position={[0, BASE + 1.5, 0]} />
        </group>
      ))}

      {rails.map((k) => {
        const a = ((k + 0.5) * Math.PI) / 3;
        const mr = PR * Math.cos(Math.PI / 6);
        return (
          <group key={k} position={[Math.cos(a) * mr, 0, Math.sin(a) * mr]} rotation={[0, -a - Math.PI / 2, 0]}>
            <mesh geometry={G.box} material={M.wood} scale={[PR, 0.05, 0.07]} position={[0, BASE + 0.72, 0]} />
            <mesh geometry={G.box} material={M.wood} scale={[PR, 0.04, 0.05]} position={[0, BASE + 0.15, 0]} />
            {[-0.65, -0.4, -0.15, 0.1, 0.35, 0.6].map((x) => (
              <mesh key={x} geometry={G.box} material={M.woodDark} scale={[0.03, 0.57, 0.03]} position={[x, BASE + 0.43, 0]} />
            ))}
          </group>
        );
      })}

      {/* canopy + glass dome */}
      <mesh geometry={canopy} material={M.awningPinkStripe} position={[0, BASE + 1.5 + 0.37, 0]} rotation={[0, Math.PI / 12, 0]} />
      <mesh geometry={G.cyl} material={M.cream} scale={[1.0, 0.1, 1.0]} position={[0, BASE + 1.5 + 0.77, 0]} />
      <mesh geometry={G.domeHalf} material={M.glassDome} scale={[1.0, 0.9, 1.0]} position={[0, BASE + 2.3, 0]} />
      {[0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4].map((a) => (
        <mesh key={a} geometry={G.torus} material={M.cream} scale={[1.0, 0.9, 1.0]} position={[0, BASE + 2.3, 0]} rotation={[0, a, 0]} />
      ))}
      <mesh geometry={G.sphere} material={M.gold} scale={0.08} position={[0, BASE + 3.22, 0]} />
      <mesh geometry={G.cone} material={M.gold} scale={[0.04, 0.25, 0.04]} position={[0, BASE + 3.38, 0]} />

      {/* interior */}
      <mesh geometry={G.box} material={M.wood} scale={[1.3, 0.5, 0.4]} position={[0, BASE + 0.25, -1.0]} />
      <mesh geometry={G.box} material={M.woodDark} scale={[1.3, 0.04, 0.3]} position={[0, BASE + 0.9, -1.35]} />
      <mesh geometry={G.cyl} material={M.ceramic} scale={[0.09, 0.14, 0.09]} position={[-0.3, BASE + 0.57, -1.0]} />
      <mesh geometry={G.cyl} material={M.copper} scale={[0.1, 0.18, 0.1]} position={[0.3, BASE + 0.59, -1.0]} />
      <Lantern position={[-0.8, BASE + 1.05, 0.2]} hang scale={1.1} />
      <Lantern position={[0.8, BASE + 1.05, 0.2]} hang scale={1.1} />
      <GlowSprite position={[0, BASE + 1.1, 0]} size={3} />

      {/* outdoors */}
      <group position={[-1.9, 0, 2.2]} scale={0.9}>
        <CafeSet position={[0, 0, 0]} rotation={0.4} />
      </group>
      <CottonTree position={[-2.5, 0, -1.0]} scale={0.9} phase={1} />
      <CottonTree position={[2.6, 0, -0.8]} scale={0.95} phase={2.5} />
      <PottedPlant position={[1.35, BASE, 1.3]} kind="bush" scale={1} />
      <PottedPlant position={[-1.4, BASE, 1.25]} scale={1.1} />
      <PottedPlant position={[2.2, 0, 1.4]} scale={1.1} />

      <Flora seed={9} radius={R} exclude={exclude} flowers={Math.round(q.flowers * 0.6)} tufts={Math.round(q.tufts * 0.6)} lavender={3} />
    </>
  );
}
