import { useWorld } from "@/store/useWorld";

export interface Quality {
  mobile: boolean;
  shadows: boolean;
  shadowMap: number;
  dpr: [number, number];
  clusters: number;
  puffs: number;
  particles: number;
  flowers: number;
  tufts: number;
  stars: number;
  segs: number;
  motion: number;
}

let cached: Quality | null = null;

/** Adaptive quality: computed once from device class + reduced-motion preference. */
export function getQuality(): Quality {
  if (cached) return cached;
  const { isMobile, reducedMotion } = useWorld.getState();
  const cores = typeof navigator !== "undefined" ? navigator.hardwareConcurrency || 4 : 4;
  const low = isMobile || cores <= 2;
  cached = {
    mobile: isMobile,
    shadows: !low,
    shadowMap: cores >= 8 ? 2048 : 1024,
    dpr: low ? [1, 1.25] : [1, 1.75],
    clusters: low ? 16 : 30,
    puffs: low ? 12 : 24,
    particles: low ? 40 : 110,
    flowers: low ? 45 : 100,
    tufts: low ? 60 : 140,
    stars: low ? 250 : 700,
    segs: low ? 28 : 44,
    motion: reducedMotion ? 0.2 : isMobile ? 0.75 : 1,
  };
  return cached;
}
