import { useLayoutEffect, useRef } from "react";
import * as THREE from "three";

export interface Bit {
  p: [number, number, number];
  s: [number, number, number] | number;
  r?: [number, number, number];
  c?: string;
}

interface Props {
  geometry: THREE.BufferGeometry;
  material: THREE.Material;
  bits: Bit[];
}

const tmpObj = new THREE.Object3D();
const tmpCol = new THREE.Color();

/** Generic instanced mesh helper for repeated decor (flowers, stones, leaves...). */
export function InstancedBits({ geometry, material, bits }: Props) {
  const ref = useRef<THREE.InstancedMesh>(null);

  useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    bits.forEach((b, i) => {
      tmpObj.position.set(b.p[0], b.p[1], b.p[2]);
      const r = b.r ?? [0, 0, 0];
      tmpObj.rotation.set(r[0], r[1], r[2]);
      if (typeof b.s === "number") tmpObj.scale.setScalar(b.s);
      else tmpObj.scale.set(b.s[0], b.s[1], b.s[2]);
      tmpObj.updateMatrix();
      m.setMatrixAt(i, tmpObj.matrix);
      if (b.c !== undefined) m.setColorAt(i, tmpCol.set(b.c));
    });
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
  }, [bits]);

  if (bits.length === 0) return null;
  return (
    <instancedMesh
      key={bits.length}
      ref={ref}
      args={[geometry, material, bits.length]}
      frustumCulled={false}
    />
  );
}
