import { useMemo } from "react";
import { Flora, type Exclusion } from "../flora";
import { G } from "../geometries";
import { GableRoof } from "../GableRoof";
import { InstancedBits, type Bit } from "../InstancedBits";
import { M } from "../materials";
import { Awning, CafeSet, CottonTree, GlowSprite, Lantern, PottedPlant, RoundWindow } from "../props";
import { getQuality } from "../quality";

const R = 3.2;

function Bench({ position, rotation = 0 }: { position: [number, number, number]; rotation?: number }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh geometry={G.box} material={M.wood} scale={[0.95, 0.05, 0.3]} position={[0, 0.3, 0]} />
      <mesh geometry={G.box} material={M.wood} scale={[0.95, 0.3, 0.04]} position={[0, 0.5, -0.15]} />
      {[-0.4, 0.4].map((x) => (
        <mesh key={x} geometry={G.box} material={M.woodDark} scale={[0.05, 0.3, 0.26]} position={[x, 0.15, 0]} />
      ))}
    </group>
  );
}

/** Cloud Garden: pastel cottage with a cotton-fluff roof, cotton trees and a resting bench. */
export function GardenIsland() {
  const q = getQuality();
  const exclude = useMemo<Exclusion[]>(
    () => [
      { x: 0.1, z: -0.6, w: 2.8, d: 2.6 },
      { x: -2.0, z: 0.3, r: 0.5 },
      { x: 2.2, z: -0.3, r: 0.5 },
      { x: -0.3, z: 1.9, r: 0.8 },
    ],
    []
  );
  const fluff = useMemo<Bit[]>(() => {
    const out: Bit[] = [];
    for (let i = 0; i < 7; i++) {
      const x = -0.95 + i * 0.32;
      out.push({ p: [x, 1.72, 0.52], s: 0.27, c: undefined });
      out.push({ p: [x, 1.72, -0.52], s: 0.27 });
      out.push({ p: [x + 0.1, 2.06, 0], s: 0.25 });
    }
    return out;
  }, []);

  return (
    <>
      <group position={[0.1, 0, -0.6]}>
        <mesh geometry={G.box} material={M.stone} scale={[2.1, 0.2, 1.6]} position={[0, 0.1, 0]} />
        <mesh geometry={G.box} material={M.pink} scale={[2, 1.0, 1.5]} position={[0, 0.7, 0]} />
        <mesh geometry={G.box} material={M.wood} scale={[2.08, 0.08, 1.58]} position={[0, 1.22, 0]} />
        <GableRoof w={2} d={1.5} y={1.25} rise={0.8} overhang={0.25} roofMat={M.cotton} prismMat={M.pink} ridgeMat={M.cottonPink} />
        <InstancedBits geometry={G.sphere} material={M.cotton} bits={fluff} />

        {/* door */}
        <group position={[-0.45, 0.2, 0.76]}>
          <mesh geometry={G.box} material={M.woodLight} scale={[0.5, 0.75, 0.05]} position={[0, 0.375, 0]} />
          <mesh geometry={G.semi} material={M.woodLight} scale={[0.25, 0.25, 1]} position={[0, 0.75, 0.026]} />
          <mesh geometry={G.archRing} material={M.wood} scale={0.27} position={[0, 0.75, 0.03]} />
          <mesh geometry={G.sphere} material={M.gold} scale={0.03} position={[0.15, 0.4, 0.05]} />
        </group>
        <RoundWindow r={0.24} position={[0.45, 0.75, 0.765]} />
        <RoundWindow r={0.2} position={[0.1 + 0.85, 0.75, 0.0]} rotation={Math.PI / 2} />
        <Awning width={1.7} depth={0.5} position={[0, 1.12, 0.76]} variant="gold" tilt={0.5} />
        <GlowSprite position={[0.45, 0.75, 1.2]} size={1.1} />
        <GlowSprite position={[-0.45, 0.6, 1.2]} size={1}  />
      </group>

      <CottonTree position={[-2.0, 0, 0.3]} scale={0.95} phase={1} pink />
      <CottonTree position={[2.2, 0, -0.3]} scale={0.85} phase={3} />
      <Bench position={[-0.4, 0, 2.0]} rotation={0.15} />
      <CafeSet position={[1.4, 0, 1.6]} rotation={-0.3} pinkTop />
      <PottedPlant position={[-1.3, 0, 0.9]} scale={1.1} />
      <PottedPlant position={[1.3, 0, 0.3]} scale={1} kind="bush" />
      <Lantern position={[0.9, 0, 0.55]} scale={1.1} />

      <Flora seed={4} radius={R} exclude={exclude} flowers={Math.round(q.flowers * 0.7)} tufts={Math.round(q.tufts * 0.6)} lavender={3} />
    </>
  );
}
