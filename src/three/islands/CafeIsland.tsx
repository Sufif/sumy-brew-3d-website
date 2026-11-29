import { useMemo } from "react";
import { CafeBuilding } from "../CafeBuilding";
import { Flora, groundY, type Exclusion } from "../flora";
import { G, mulberry32 } from "../geometries";
import { InstancedBits, type Bit } from "../InstancedBits";
import { M } from "../materials";
import { CafeSet, CottonTree, Lantern, PottedPlant } from "../props";
import { getQuality } from "../quality";

const R = 5;
const PATH = Array.from({ length: 10 }, (_, k) => ({
  x: -0.2 + Math.sin(k * 0.7) * 0.45,
  z: 1.6 + k * 0.33,
}));

export function CafeIsland() {
  const q = getQuality();
  const exclude = useMemo<Exclusion[]>(
    () => [
      { x: 0, z: -0.9, w: 4.4, d: 3.4 },
      { x: -2.5, z: 1.9, r: 1.15 },
      { x: 2.6, z: 2.3, r: 1.15 },
      { x: -3.7, z: -0.2, r: 0.5 },
      { x: 3.8, z: -0.4, r: 0.5 },
      ...PATH.map((p) => ({ x: p.x, z: p.z, r: 0.42 })),
    ],
    []
  );
  const pathBits = useMemo<Bit[]>(() => {
    const rnd = mulberry32(5);
    const cols = ["#cfc6b4", "#d9d0be", "#bfb6a5"];
    return PATH.map((p) => ({
      p: [p.x, groundY(p.x, p.z, R) + 0.03, p.z],
      s: [0.3 + rnd() * 0.06, 0.06, 0.24 + rnd() * 0.05],
      r: [0, rnd() * 3, 0],
      c: cols[Math.floor(rnd() * 3)],
    }));
  }, []);

  return (
    <>
      <CafeBuilding position={[0, 0, -0.9]} />
      <InstancedBits geometry={G.cylLow} material={M.flower} bits={pathBits} />

      <CafeSet position={[-2.5, 0, 1.9]} rotation={0.25} />
      <CafeSet position={[2.6, 0, 2.3]} rotation={-0.3} pinkTop />

      <CottonTree position={[-3.7, 0, -0.2]} scale={1.15} phase={0} />
      <CottonTree position={[3.8, 0, -0.4]} scale={1.1} phase={2} pink />

      <PottedPlant position={[0.95, 0, 1.2]} scale={1.4} />
      <PottedPlant position={[-1.75, 0, 0.55]} scale={1.2} kind="bush" />
      <PottedPlant position={[1.85, 0, 0.4]} scale={1} kind="bush" />
      <Lantern position={[-1.2, 0, 1.4]} scale={1.2} />
      <Lantern position={[1.55, 0, 1.6]} scale={1.2} />

      <Flora seed={1} radius={R} exclude={exclude} flowers={q.flowers} tufts={q.tufts} lavender={4} />
    </>
  );
}
