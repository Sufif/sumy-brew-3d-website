import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { G } from "./geometries";
import { M } from "./materials";

interface Props {
  /** length along x */
  w: number;
  /** depth along z */
  d: number;
  /** y of the wall top */
  y: number;
  rise: number;
  overhang?: number;
  roofMat?: THREE.Material;
  prismMat?: THREE.Material;
  ridgeMat?: THREE.Material;
}

/** Reusable gable roof (ridge along x): two slabs, fascia, log ridge and attic prism. */
export function GableRoof({
  w,
  d,
  y,
  rise,
  overhang = 0.27,
  roofMat = M.shingle,
  prismMat = M.cream,
  ridgeMat = M.wood,
}: Props) {
  const run = d / 2 + overhang;
  const th = Math.atan2(rise, run);
  const slope = Math.hypot(run, rise);
  const extra = 0.1;
  const total = slope + extra + 0.06;
  const dd = (slope + extra - 0.06) / 2;
  const cz = Math.cos(th) * dd;
  const cy = y + rise - Math.sin(th) * dd;
  const slabW = w + overhang * 1.6;
  const ez = Math.cos(th) * (slope + extra);
  const ey = y + rise - Math.sin(th) * (slope + extra);

  const prism = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-d / 2, y - 0.02);
    s.lineTo(d / 2, y - 0.02);
    s.lineTo(0, y + rise - 0.1);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false });
    g.rotateY(-Math.PI / 2);
    g.translate(w / 2, 0, 0);
    return g;
  }, [w, d, y, rise]);
  useEffect(() => () => prism.dispose(), [prism]);

  return (
    <group>
      <mesh geometry={prism} material={prismMat} />
      {[1, -1].map((s) => (
        <group key={s}>
          <mesh geometry={G.box} material={roofMat} scale={[slabW, 0.14, total]} position={[0, cy, s * cz]} rotation={[s * th, 0, 0]} />
          <mesh geometry={G.box} material={ridgeMat} scale={[slabW + 0.02, 0.1, 0.09]} position={[0, ey, s * ez]} rotation={[s * th, 0, 0]} />
        </group>
      ))}
      <mesh
        geometry={G.cyl}
        material={ridgeMat}
        rotation={[0, 0, Math.PI / 2]}
        scale={[0.12, slabW + 0.1, 0.12]}
        position={[0, y + rise + 0.05, 0]}
      />
    </group>
  );
}
