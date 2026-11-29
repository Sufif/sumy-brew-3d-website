import { useEffect } from "react";
import { useWorld, type ViewId } from "@/store/useWorld";

const SECTIONS: [string, ViewId][] = [
  ["hero", "hero"],
  ["islands", "islands"],
  ["final", "final"],
];

/**
 * Decides which 3D camera "view" is active from the scroll position.
 * When none of the transparent sections are visible the canvas is paused ("hidden").
 */
export function useViewTracker() {
  useEffect(() => {
    let raf = 0;
    const compute = () => {
      raf = 0;
      const vh = window.innerHeight;
      let best: ViewId = "hidden";
      let bestOverlap = 2;
      for (const [id, view] of SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        const overlap = Math.min(r.bottom, vh) - Math.max(r.top, 0);
        if (overlap > bestOverlap) {
          bestOverlap = overlap;
          best = view;
        }
      }
      useWorld.getState().setView(best);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
}
