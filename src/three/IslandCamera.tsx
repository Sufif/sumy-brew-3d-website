import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { getIsland } from "@/data/islands";
import { useWorld, type IslandId, type ViewId } from "@/store/useWorld";
import { pointer } from "./env";
import { getQuality } from "./quality";

const TAN_HALF = 0.344; // tan(fov/2) for fov 38

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** How much to pull back so a radius-R subject fits horizontally on narrow screens. */
function fit(R: number, baseDist: number, aspect: number, max = 2.8) {
  const need = (R * 1.25) / (TAN_HALF * Math.min(aspect, 1.8));
  return clamp(need / baseDist, 1, max);
}

function computePose(
  view: ViewId,
  selected: IslandId | null,
  aspect: number,
  outPos: THREE.Vector3,
  outTarget: THREE.Vector3
) {
  const wide = aspect > 1.2;
  if (view === "islands") {
    if (selected) {
      const isl = getIsland(selected);
      const R = isl.radius;
      const off = new THREE.Vector3(R * 0.55, R * 0.5 + 1, R * 2.9 + 3);
      const f = fit(R + 0.8, off.length(), aspect);
      outTarget.set(
        isl.position[0] + (wide ? -R * 0.55 : 0),
        isl.position[1] + 1.2 + (wide ? R * 0.3 : -R * 0.5),
        isl.position[2]
      );
      outPos.copy(outTarget).addScaledVector(off, f);
    } else {
      const off = new THREE.Vector3(0, 6, 33);
      const f = fit(aspect > 1 ? 18 : 13, off.length(), aspect, 3.4);
      outTarget.set(0, 2.5, -5);
      outPos.copy(outTarget).addScaledVector(off, f);
    }
    return;
  }
  if (view === "final") {
    const off = new THREE.Vector3(-4.5, 1.6, 13);
    const f = fit(6.2, off.length(), aspect);
    if (wide) outTarget.set(-2.6, 3.0, 0);
    else outTarget.set(0, 4.2, 0);
    outPos.copy(outTarget).addScaledVector(off, f);
    return;
  }
  // hero (also used while hidden so the camera rests at a sensible pose)
  const off = new THREE.Vector3(5.5, 4.2, 13.5);
  const f = Math.max(fit(6, off.length(), aspect), wide ? 1.3 : 1);
  if (wide) outTarget.set(-Math.min(3.6, 1.4 + (aspect - 1.2) * 3.5), 1.4, 0);
  else outTarget.set(0, 3.1, 0);
  outPos.copy(outTarget).addScaledVector(off, f);
}

/** Cinematic camera: eased moves between view poses, gentle drift and mouse parallax. */
export function IslandCamera() {
  const q = getQuality();
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  const cur = useRef({
    pos: new THREE.Vector3(),
    target: new THREE.Vector3(),
    wantPos: new THREE.Vector3(),
    wantTarget: new THREE.Vector3(),
    px: 0,
    py: 0,
    init: false,
  });

  useEffect(() => {
    if (q.mobile) return;
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [q.mobile]);

  useFrame(({ clock }, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const c = cur.current;
    const st = useWorld.getState();
    computePose(st.view === "hidden" ? "hero" : st.view, st.selected, size.width / size.height, c.wantPos, c.wantTarget);
    if (!c.init) {
      c.pos.copy(c.wantPos);
      c.target.copy(c.wantTarget);
      c.init = true;
    }
    const lambda = q.motion < 0.5 ? 6 : 1.9;
    c.pos.x = THREE.MathUtils.damp(c.pos.x, c.wantPos.x, lambda, dt);
    c.pos.y = THREE.MathUtils.damp(c.pos.y, c.wantPos.y, lambda, dt);
    c.pos.z = THREE.MathUtils.damp(c.pos.z, c.wantPos.z, lambda, dt);
    c.target.x = THREE.MathUtils.damp(c.target.x, c.wantTarget.x, lambda * 1.1, dt);
    c.target.y = THREE.MathUtils.damp(c.target.y, c.wantTarget.y, lambda * 1.1, dt);
    c.target.z = THREE.MathUtils.damp(c.target.z, c.wantTarget.z, lambda * 1.1, dt);
    c.px = THREE.MathUtils.damp(c.px, pointer.x, 2.5, dt);
    c.py = THREE.MathUtils.damp(c.py, pointer.y, 2.5, dt);

    const t = clock.elapsedTime;
    const m = q.motion;
    camera.position.set(
      c.pos.x + c.px * 1.1 * m + Math.sin(t * 0.12) * 0.45 * m,
      c.pos.y - c.py * 0.55 * m + Math.sin(t * 0.09) * 0.22 * m,
      c.pos.z
    );
    camera.lookAt(c.target);
  });

  return null;
}
