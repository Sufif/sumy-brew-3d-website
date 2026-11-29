import { useMemo } from "react";
import { Flora, type Exclusion } from "../flora";
import { G } from "../geometries";
import { GableRoof } from "../GableRoof";
import { M } from "../materials";
import { ArchWindow, Awning, GlowSprite, Lantern, PottedPlant, RoundWindow, SignPlaque, Steam } from "../props";
import { getQuality } from "../quality";

const R = 3;

/** Little Roastery: wooden cottage, brick chimney with smoke, copper roasting drum and bean sacks. */
export function RoasteryIsland() {
  const q = getQuality();
  const exclude = useMemo<Exclusion[]>(
    () => [
      { x: 0, z: -0.5, w: 2.9, d: 2.4 },
      { x: 1.8, z: 1.0, r: 0.7 },
      { x: -1.5, z: 1.0, r: 0.8 },
    ],
    []
  );
  return (
    <>
      <group position={[0, 0, -0.5]}>
        <mesh geometry={G.box} material={M.stone} scale={[2.2, 0.2, 1.6]} position={[0, 0.1, 0]} />
        <mesh geometry={G.box} material={M.woodLight} scale={[2.1, 1.1, 1.5]} position={[0, 0.75, 0]} />
        {[-0.7, 0, 0.7].map((x) => (
          <mesh key={x} geometry={G.box} material={M.wood} scale={[0.08, 1.1, 0.04]} position={[x, 0.75, 0.77]} />
        ))}
        <mesh geometry={G.box} material={M.wood} scale={[2.18, 0.08, 1.58]} position={[0, 1.32, 0]} />
        <GableRoof w={2.1} d={1.5} y={1.35} rise={0.8} roofMat={M.shingleGold} prismMat={M.woodLight} />

        <mesh geometry={G.box} material={M.brick} scale={[0.42, 1.5, 0.42]} position={[0.62, 2.1, -0.3]} />
        <mesh geometry={G.box} material={M.woodDark} scale={[0.54, 0.12, 0.54]} position={[0.62, 2.9, -0.3]} />
        <Steam position={[0.62, 3.0, -0.3]} scale={2.6} count={4} />

        <group position={[-0.15, 0.2, 0.76]}>
          <mesh geometry={G.box} material={M.wood} scale={[0.55, 0.8, 0.05]} position={[0, 0.4, 0]} />
          <mesh geometry={G.semi} material={M.wood} scale={[0.275, 0.275, 1]} position={[0, 0.8, 0.0]} />
          <ArchWindow w={0.26} h={0.25} position={[0, 0.45, 0.03]} sill={false} />
          <mesh geometry={G.sphere} material={M.gold} scale={0.03} position={[0.17, 0.35, 0.05]} />
        </group>
        <ArchWindow w={0.4} h={0.45} position={[-0.75, 0.55, 0.765]} />
        <RoundWindow r={0.22} position={[0.65, 0.85, 0.765]} />
        <Awning width={1.4} depth={0.5} position={[-0.15, 1.13, 0.77]} variant="gold" tilt={0.5} />
        <SignPlaque position={[1.06, 0.95, 0.5]} scale={0.38} rotation={Math.PI / 2} />
        <GlowSprite position={[-0.75, 0.75, 1.2]} size={1.1} />
        <GlowSprite position={[0.65, 0.85, 1.2]} size={0.9} />
      </group>

      {/* roasting drum */}
      <group position={[1.8, 0, 1.0]}>
        {[-0.3, 0.3].map((x) => (
          <mesh key={x} geometry={G.box} material={M.woodDark} scale={[0.05, 0.4, 0.4]} position={[x, 0.2, 0]} />
        ))}
        <mesh geometry={G.cyl} material={M.copper} rotation={[0, 0, Math.PI / 2]} scale={[0.26, 0.7, 0.26]} position={[0, 0.5, 0]} />
        <mesh geometry={G.cone} material={M.copper} scale={[0.18, 0.2, 0.18]} position={[0, 0.85, 0]} />
        <mesh geometry={G.cyl} material={M.gold} scale={[0.04, 0.1, 0.04]} position={[0.38, 0.5, 0]} rotation={[0, 0, Math.PI / 2]} />
      </group>
      {/* sacks */}
      {([[-1.55, 0.2, 1.0], [-1.25, 0.18, 1.25], [-1.35, 0.17, 0.7]] as [number, number, number][]).map((p, i) => (
        <group key={i} position={p}>
          <mesh geometry={G.sphere} material={M.sack} scale={[0.26, 0.22, 0.2]} />
          <mesh geometry={G.cyl} material={M.rope} scale={[0.1, 0.05, 0.1]} position={[0, 0.2, 0]} />
        </group>
      ))}
      <PottedPlant position={[-2.0, 0, 0.1]} kind="bush" scale={1.2} />
      <PottedPlant position={[1.0, 0, 0.9]} kind="bush" scale={0.9} />
      <Lantern position={[0.6, 0, 1.4]} scale={1.1} />

      <Flora seed={7} radius={R} exclude={exclude} flowers={Math.round(q.flowers * 0.5)} tufts={Math.round(q.tufts * 0.5)} lavender={2} />
    </>
  );
}
