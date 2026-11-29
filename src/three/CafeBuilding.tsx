import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { G } from "./geometries";
import { M } from "./materials";
import { GableRoof } from "./GableRoof";
import { ArchWindow, Awning, GlowSprite, RoundWindow, SignPlaque, Steam, WallLamp } from "./props";

type V3 = [number, number, number];

function Dormer({ x, geo }: { x: number; geo: THREE.BufferGeometry }) {
  return (
    <group position={[x, 0, 0]}>
      <mesh geometry={G.box} material={M.cream} scale={[0.62, 0.62, 0.6]} position={[0, 3.74, 0.65]} />
      <mesh geometry={geo} material={M.cream} position={[0, 4.05, 0.95]} />
      <mesh geometry={G.box} material={M.shingle} scale={[0.5, 0.05, 0.78]} position={[-0.2, 4.2, 0.66]} rotation={[0, 0, 0.7]} />
      <mesh geometry={G.box} material={M.shingle} scale={[0.5, 0.05, 0.78]} position={[0.2, 4.2, 0.66]} rotation={[0, 0, -0.7]} />
      <mesh geometry={G.cyl} material={M.wood} rotation={[Math.PI / 2, 0, 0]} scale={[0.04, 0.8, 0.04]} position={[0, 4.35, 0.66]} />
      <ArchWindow w={0.28} h={0.2} position={[0, 3.52, 0.955]} sill={false} />
    </group>
  );
}

/** The SUMY BREW café: cream stucco walls, brown shingled roof, round windows, arched door. */
export function CafeBuilding({ position = [0, 0, 0] as V3 }: { position?: V3 }) {
  const dormerGable = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.31, 0);
    s.lineTo(0.31, 0);
    s.lineTo(0, 0.3);
    s.closePath();
    return new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false });
  }, []);
  useEffect(() => () => dormerGable.dispose(), [dormerGable]);

  return (
    <group position={position}>
      {/* body */}
      <mesh geometry={G.box} material={M.brick} scale={[3.7, 0.45, 2.7]} position={[0, 0.225, 0]} />
      <mesh geometry={G.box} material={M.cream} scale={[3.5, 1.9, 2.55]} position={[0, 1.4, 0]} />
      <mesh geometry={G.box} material={M.wood} scale={[3.76, 0.16, 2.82]} position={[0, 2.43, 0]} />
      <mesh geometry={G.box} material={M.cream} scale={[3.5, 0.5, 2.55]} position={[0, 2.76, 0]} />
      {[-1, 1].flatMap((sx) =>
        [-1, 1].map((sz) => (
          <mesh key={`${sx}${sz}`} geometry={G.box} material={M.wood} scale={[0.13, 1.9, 0.13]} position={[sx * 1.75, 1.4, sz * 1.28]} />
        ))
      )}
      {[-1.5, -1.0, 1.2, 1.55].map((x) => (
        <mesh key={x} geometry={G.box} material={M.wood} scale={[0.08, 0.5, 0.05]} position={[x, 2.76, 1.29]} />
      ))}

      <GableRoof w={3.5} d={2.55} y={3.0} rise={1.25} />

      {/* dormers */}
      <Dormer x={-0.8} geo={dormerGable} />
      <Dormer x={0.8} geo={dormerGable} />

      {/* chimney */}
      <mesh geometry={G.box} material={M.cream} scale={[0.42, 1.3, 0.42]} position={[-1.0, 4.25, -0.4]} />
      <mesh geometry={G.box} material={M.wood} scale={[0.48, 0.08, 0.48]} position={[-1.0, 4.78, -0.4]} />
      <mesh geometry={G.box} material={M.woodDark} scale={[0.56, 0.12, 0.56]} position={[-1.0, 4.96, -0.4]} />
      <Steam position={[-1.0, 5.05, -0.4]} scale={2.2} />

      {/* front door */}
      <group position={[-0.2, 0.45, 1.28]}>
        {[-0.46, 0.46].map((x) => (
          <mesh key={x} geometry={G.box} material={M.wood} scale={[0.1, 1.2, 0.1]} position={[x, 0.6, 0.02]} />
        ))}
        <mesh geometry={G.archRing} material={M.wood} scale={0.46} position={[0, 1.2, 0.02]} />
        <mesh geometry={G.box} material={M.woodLight} scale={[0.84, 1.2, 0.06]} position={[0, 0.6, 0.0]} />
        <mesh geometry={G.semi} material={M.woodLight} scale={[0.42, 0.42, 1]} position={[0, 1.2, 0.031]} />
        <ArchWindow w={0.36} h={0.3} position={[0, 0.7, 0.03]} sill={false} />
        {[0.28, 0.0].map((y) => (
          <mesh key={y} geometry={G.box} material={M.wood} scale={[0.78, 0.025, 0.02]} position={[0, 0.32 + y * 0, 0.035]} />
        ))}
        <mesh geometry={G.sphere} material={M.gold} scale={0.035} position={[0.29, 0.55, 0.06]} />
      </group>
      <mesh geometry={G.cyl} material={M.stone} scale={[0.78, 0.42, 0.42]} position={[-0.2, 0.21, 1.5]} />
      <mesh geometry={G.cyl} material={M.stoneDark} scale={[0.98, 0.2, 0.62]} position={[-0.2, 0.1, 1.72]} />

      {/* windows */}
      <RoundWindow r={0.36} position={[-1.2, 1.6, 1.285]} />
      <RoundWindow r={0.3} position={[0.8, 1.55, 1.285]} />
      <RoundWindow r={0.3} position={[-1.76, 1.6, 0]} rotation={-Math.PI / 2} />
      <RoundWindow r={0.2} position={[1.77, 3.45, 0]} rotation={Math.PI / 2} />
      <RoundWindow r={0.2} position={[-1.77, 3.45, 0]} rotation={-Math.PI / 2} />
      <ArchWindow w={0.9} h={0.7} position={[1.77, 0.95, 0.1]} rotation={Math.PI / 2} />
      <Awning width={1.35} depth={0.55} position={[1.8, 2.2, 0.1]} rotation={Math.PI / 2} tilt={0.5} />
      <mesh geometry={G.box} material={M.wood} scale={[0.14, 0.14, 1.1]} position={[1.84, 0.82, 0.1]} />
      {[-0.35, -0.12, 0.12, 0.35].map((z, i) => (
        <mesh
          key={z}
          geometry={G.sphere}
          material={i % 2 ? M.leaf : M.cottonPink}
          scale={0.08}
          position={[1.84, 0.95, 0.1 + z]}
        />
      ))}

      {/* front details */}
      <Awning width={1.9} depth={0.7} position={[-0.2, 2.22, 1.29]} />
      <WallLamp position={[-0.78, 2.05, 1.275]} />
      <WallLamp position={[0.5, 2.05, 1.275]} />
      <SignPlaque position={[0.2, 2.76, 1.33]} scale={0.95} />

      {/* night glow halos */}
      <GlowSprite position={[-1.2, 1.6, 1.7]} size={1.5} />
      <GlowSprite position={[0.8, 1.55, 1.65]} size={1.3} />
      <GlowSprite position={[2.25, 1.35, 0.1]} size={1.8} />
      <GlowSprite position={[-0.8, 3.7, 1.2]} size={0.9} />
      <GlowSprite position={[0.8, 3.7, 1.2]} size={0.9} />
    </group>
  );
}
