import { useEffect, useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { G, mulberry32 } from "./geometries";
import { M } from "./materials";
import { CONTENT_Y, DOME, groundY, rimNoise } from "./flora";
import { InstancedBits, type Bit } from "./InstancedBits";
import { getQuality } from "./quality";
import { useWorld, type IslandId } from "@/store/useWorld";
import { scrollToId } from "@/utils/webgl";

function buildRock(R: number, depth: number, seed: number, segs: number) {
  const rings = 9;
  const pos: number[] = [];
  const col: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  const rnd = mulberry32(seed * 13 + 1);
  const cA = new THREE.Color("#a56c4b");
  const cB = new THREE.Color("#c99163");
  const cC = new THREE.Color("#6d4333");
  const tmp = new THREE.Color();
  const jit: number[][] = [];
  for (let i = 0; i <= rings; i++) {
    jit.push([]);
    for (let j = 0; j < segs; j++) jit[i].push(rnd());
  }
  for (let i = 0; i <= rings; i++) {
    const t = i / rings;
    const prof =
      i === rings ? 0 : Math.pow(Math.cos((t * Math.PI) / 2), 0.85) * (1 + 0.09 * Math.sin(t * 16 + seed));
    const y = -0.3 - depth * Math.pow(t, 0.92) * (i === rings ? 1 + 0.2 * rnd() : 1);
    const cx = Math.sin(seed) * R * 0.1 * t * t;
    const cz = Math.cos(seed * 1.7) * R * 0.1 * t * t;
    for (let j = 0; j <= segs; j++) {
      const th = (j / segs) * Math.PI * 2;
      const jv = i === 0 ? 0.5 : jit[i][j % segs];
      const r = R * rimNoise(th, seed) * prof * (0.93 + 0.14 * jv);
      const yy = y + (i > 0 && i < rings ? (jv - 0.5) * depth * 0.07 : 0);
      pos.push(r * Math.cos(th) + cx, yy, r * Math.sin(th) + cz);
      tmp.copy(cA).lerp(cB, jv).lerp(cC, t * 0.55);
      col.push(tmp.r, tmp.g, tmp.b);
      uv.push((j / segs) * 3, t * 1.5);
    }
  }
  const row = segs + 1;
  for (let i = 0; i < rings; i++) {
    for (let j = 0; j < segs; j++) {
      const a = i * row + j;
      const b = a + 1;
      const c = a + row;
      const d = c + 1;
      idx.push(a, b, c, b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function buildGrass(R: number, seed: number, segs: number) {
  const geo = new THREE.SphereGeometry(1, segs, 5, 0, Math.PI * 2, 0, Math.PI / 2);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const z = p.getZ(i);
    const f = rimNoise(Math.atan2(z, x), seed);
    p.setX(i, x * f * R);
    p.setZ(i, z * f * R);
    p.setY(i, p.getY(i) * DOME);
  }
  geo.computeVertexNormals();
  return geo;
}

function buildSkirt(R: number, seed: number, segs: number) {
  const geo = new THREE.CylinderGeometry(1, 0.985, 1, segs, 1, true);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const z = p.getZ(i);
    const f = rimNoise(Math.atan2(z, x), seed) * R;
    p.setX(i, x * f);
    p.setZ(i, z * f);
    p.setY(i, p.getY(i) * 0.5 - 0.25);
  }
  geo.computeVertexNormals();
  return geo;
}

function buildWood(R: number, tube: number, seed: number) {
  const geo = new THREE.TorusGeometry(R, tube, 7, 60);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    const th = Math.atan2(y, x);
    const f = rimNoise(th, seed) * (1 + 0.06 * Math.sin(7 * th + seed));
    p.setX(i, x * f);
    p.setY(i, y * f);
    p.setZ(i, p.getZ(i) * (1 + 0.5 * Math.sin(5 * th + seed)) + Math.sin(3 * th) * 0.1);
  }
  geo.rotateX(Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

interface Props {
  id: IslandId;
  position: [number, number, number];
  radius: number;
  depth: number;
  seed: number;
  phase?: number;
  stoneArc?: [number, number] | null;
  stoneCount?: number;
  driftwood?: boolean;
  vineCount?: number;
  shadows?: boolean;
  children?: ReactNode;
}

const STONE_COLORS = ["#cfc6b4", "#d9d0be", "#bfb6a5", "#c7beb0"];
const MOSS_COLORS = ["#76a450", "#6a9a48", "#86b25c", "#5f9142"];
const LEAF_COLORS = ["#4f8c43", "#5f9b4a", "#3f7c3a"];

export function FloatingIsland({
  id,
  position,
  radius: R,
  depth,
  seed,
  phase = 0,
  stoneArc = null,
  stoneCount = 0,
  driftwood = false,
  vineCount = 5,
  shadows = false,
  children,
}: Props) {
  const q = getQuality();
  const group = useRef<THREE.Group>(null);
  const vineRef = useRef<THREE.Group>(null);

  const geos = useMemo(
    () => ({
      rock: buildRock(R, depth, seed, q.segs),
      grass: buildGrass(R, seed, q.segs),
      skirt: buildSkirt(R, seed, q.segs),
      wood1: driftwood ? buildWood(R * 0.93, 0.2, seed) : null,
      wood2: driftwood ? buildWood(R * 0.78, 0.17, seed + 2) : null,
    }),
    [R, depth, seed, q.segs, driftwood]
  );
  useEffect(
    () => () => {
      Object.values(geos).forEach((g) => g?.dispose());
    },
    [geos]
  );

  const bits = useMemo(() => {
    const rnd = mulberry32(seed * 31 + 7);
    const moss: Bit[] = [];
    const mossCount = Math.round(R * 6);
    for (let k = 0; k < mossCount; k++) {
      const th = (k / mossCount) * Math.PI * 2 + rnd() * 0.3;
      const rr = R * rimNoise(th, seed) * (0.96 + rnd() * 0.06);
      moss.push({
        p: [Math.cos(th) * rr, -0.1 - rnd() * 0.18, Math.sin(th) * rr],
        s: [0.22 + rnd() * 0.22, 0.12 + rnd() * 0.08, 0.22 + rnd() * 0.22],
        r: [0, rnd() * 3, 0],
        c: MOSS_COLORS[Math.floor(rnd() * 4)],
      });
    }
    const stones: Bit[] = [];
    if (stoneArc && stoneCount > 0) {
      for (let k = 0; k < stoneCount; k++) {
        const th = stoneArc[0] + ((stoneArc[1] - stoneArc[0]) * (k + 0.5)) / stoneCount + (rnd() - 0.5) * 0.04;
        const rr = R * rimNoise(th, seed) * 0.9;
        const x = Math.cos(th) * rr;
        const z = Math.sin(th) * rr;
        const sz = 0.9 + rnd() * 0.3;
        stones.push({
          p: [x, groundY(x, z, R) + CONTENT_Y + 0.02, z],
          s: [0.5 * sz * (R / 5 + 0.4), 0.17 * sz, 0.3 * sz],
          r: [0, -th - Math.PI / 2, 0],
          c: STONE_COLORS[Math.floor(rnd() * 4)],
        });
      }
    }
    const strings: Bit[] = [];
    const leaves: Bit[] = [];
    for (let v = 0; v < vineCount; v++) {
      const th = rnd() * Math.PI * 2;
      const rr = R * rimNoise(th, seed) * 1.0;
      const x = Math.cos(th) * rr;
      const z = Math.sin(th) * rr;
      const L = 0.8 + rnd() * 1.5;
      strings.push({ p: [x, -0.3 - L / 2, z], s: [0.012, L, 0.012] });
      const n = Math.floor(L / 0.15);
      for (let k = 0; k < n; k++) {
        const side = k % 2 ? 1 : -1;
        leaves.push({
          p: [x + side * 0.05, -0.38 - k * 0.15, z + (rnd() - 0.5) * 0.05],
          s: [0.075, 0.05, 0.03],
          r: [0, rnd() * 3, side * 0.6],
          c: LEAF_COLORS[Math.floor(rnd() * 3)],
        });
      }
    }
    const pebbles: Bit[] = [];
    for (let k = 0; k < 4; k++) {
      pebbles.push({
        p: [(rnd() - 0.5) * R * 0.9, -depth - 0.5 - rnd() * 1.4, (rnd() - 0.5) * R * 0.9],
        s: 0.1 + rnd() * 0.22,
        r: [rnd() * 3, rnd() * 3, rnd() * 3],
      });
    }
    return { moss, stones, strings, leaves, pebbles };
  }, [R, depth, seed, stoneArc, stoneCount, vineCount]);

  // cast / receive shadows only where requested (main island)
  useEffect(() => {
    if (!shadows || !group.current) return;
    group.current.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.isMesh) {
        const mat = m.material as THREE.Material;
        if (mat.transparent) return;
        m.castShadow = true;
        m.receiveShadow = true;
      }
    });
  }, [shadows]);

  useFrame(({ clock }, dt) => {
    const g = group.current;
    if (!g) return;
    const t = clock.elapsedTime;
    const m = q.motion;
    g.position.y = position[1] + Math.sin(t * 0.6 + phase) * 0.16 * m;
    g.rotation.y = Math.sin(t * 0.18 + phase) * 0.035 * m;
    g.rotation.z = Math.sin(t * 0.4 + phase * 1.3) * 0.008 * m;
    const st = useWorld.getState();
    const target = st.hovered === id ? 1.035 : 1;
    g.scale.setScalar(g.scale.x + (target - g.scale.x) * Math.min(1, Math.min(dt, 0.05) * 5));
    if (vineRef.current) vineRef.current.rotation.z = Math.sin(t * 0.8 + phase) * 0.012 * m;
  });

  const setHovered = useWorld.getState().setHovered;

  return (
    <group ref={group} position={position}>
      {/* interaction hit-proxy */}
      <mesh
        visible={false}
        geometry={G.sphere}
        position={[0, -depth * 0.35 + 1.2, 0]}
        scale={[R * 1.2, depth * 0.6 + 2.8, R * 1.2]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(id);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          if (useWorld.getState().hovered === id) setHovered(null);
          document.body.style.cursor = "";
        }}
        onClick={(e) => {
          e.stopPropagation();
          useWorld.getState().select(id);
          if (useWorld.getState().view !== "islands") scrollToId("islands");
        }}
      />

      <mesh geometry={geos.rock} material={M.rock} />
      <mesh geometry={geos.skirt} material={M.grass} />
      <mesh geometry={geos.grass} material={M.grass} />
      {geos.wood1 && <mesh geometry={geos.wood1} material={M.woodDark} position={[0, -0.62, 0]} />}
      {geos.wood2 && <mesh geometry={geos.wood2} material={M.woodDark} position={[0, -1.25, 0]} rotation={[0.05, 0.6, -0.04]} />}

      <InstancedBits geometry={G.ico} material={M.flower} bits={bits.moss} />
      <InstancedBits geometry={G.dodeca} material={M.flower} bits={bits.stones} />
      <group ref={vineRef}>
        <InstancedBits geometry={G.cylLow} material={M.vine} bits={bits.strings} />
        <InstancedBits geometry={G.sphereLow} material={M.flower} bits={bits.leaves} />
      </group>
      <InstancedBits geometry={G.dodeca} material={M.stoneDark} bits={bits.pebbles} />
      {[0.35, -0.5].map((o, i) => (
        <mesh
          key={i}
          geometry={G.sphere}
          material={M.water}
          scale={[0.05, 0.09, 0.05]}
          position={[o * R * 0.2, -depth - 0.25 - i * 0.5, o * R * 0.1]}
        />
      ))}

      <group position={[0, CONTENT_Y, 0]}>{children}</group>
    </group>
  );
}
