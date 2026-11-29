import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { mulberry32 } from "./geometries";
import { InstancedBits, type Bit } from "./InstancedBits";
import { M } from "./materials";
import { getQuality } from "./quality";

const cloudGeo = new THREE.SphereGeometry(1, 12, 9);
const RANGE = 95;

interface ClusterCfg {
  x: number;
  y: number;
  z: number;
  speed: number;
  bits: Bit[];
}

function Cluster({ cfg, motion }: { cfg: ClusterCfg; motion: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const g = ref.current;
    if (!g) return;
    g.position.x = ((cfg.x + clock.elapsedTime * cfg.speed * motion + RANGE) % (2 * RANGE)) - RANGE;
  });
  return (
    <group ref={ref} position={[cfg.x, cfg.y, cfg.z]}>
      <InstancedBits geometry={cloudGeo} material={M.cloud} bits={cfg.bits} />
    </group>
  );
}

/** Soft cotton-like cloud banks: instanced puffs grouped in drifting clusters. */
export function CloudLayer() {
  const q = getQuality();
  const clusters = useMemo<ClusterCfg[]>(() => {
    const rnd = mulberry32(2024);
    return Array.from({ length: q.clusters }, (_, i) => {
      const kind = i % 5 < 2 ? "sea" : i % 5 < 4 ? "low" : "back";
      const side = rnd() > 0.5 ? 1 : -1;
      const size = kind === "sea" ? 4 + rnd() * 4.5 : kind === "low" ? 3 + rnd() * 2.5 : 3 + rnd() * 3;
      const x = kind === "sea" ? (rnd() - 0.5) * 140 : kind === "low" ? side * (7 + rnd() * 20) : side * (20 + rnd() * 30);
      const y = kind === "sea" ? -14 + rnd() * 6 : kind === "low" ? -11 + rnd() * 5 : -3 + rnd() * 12;
      const z = kind === "sea" ? -60 + rnd() * 70 : kind === "low" ? -22 + rnd() * 28 : -62 + rnd() * 36;
      const bits: Bit[] = Array.from({ length: q.puffs }, () => {
        const ox = (rnd() - 0.5) * size * 3.4;
        const oz = (rnd() - 0.5) * size * 1.1;
        const edge = 1 - Math.min(1, Math.abs(ox) / (size * 1.8));
        const r = size * (0.2 + rnd() * 0.28);
        return {
          p: [ox, Math.abs(rnd() - 0.3) * size * 0.5 * edge, oz],
          s: [r, r * (0.78 + rnd() * 0.2), r],
        };
      });
      return { x, y, z, speed: (0.15 + rnd() * 0.35) * (kind === "sea" ? 0.7 : 1), bits };
    });
  }, [q.clusters, q.puffs]);

  return (
    <group>
      {clusters.map((c, i) => (
        <Cluster key={i} cfg={c} motion={q.motion} />
      ))}
    </group>
  );
}
