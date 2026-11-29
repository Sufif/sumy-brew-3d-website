import { create } from "zustand";
import { detectWebGL } from "@/utils/webgl";

export type ViewId = "hero" | "islands" | "final" | "hidden";
export type IslandId = "cafe" | "garden" | "roastery" | "terrace";

const mq = (q: string) =>
  typeof window !== "undefined" && typeof window.matchMedia === "function"
    ? window.matchMedia(q).matches
    : false;

interface WorldState {
  night: boolean;
  view: ViewId;
  selected: IslandId | null;
  hovered: IslandId | null;
  sceneReady: boolean;
  introDone: boolean;
  webgl: boolean;
  reducedMotion: boolean;
  isMobile: boolean;
  toggleNight: () => void;
  setView: (v: ViewId) => void;
  select: (id: IslandId | null) => void;
  setHovered: (id: IslandId | null) => void;
  setSceneReady: () => void;
  setIntroDone: () => void;
  setWebgl: (v: boolean) => void;
}

export const useWorld = create<WorldState>((set) => ({
  night: false,
  view: "hero",
  selected: null,
  hovered: null,
  sceneReady: false,
  introDone: false,
  webgl: detectWebGL(),
  reducedMotion: mq("(prefers-reduced-motion: reduce)"),
  isMobile: mq("(max-width: 820px), (pointer: coarse)"),
  toggleNight: () => set((s) => ({ night: !s.night })),
  setView: (view) => set((s) => (s.view === view ? s : { view })),
  select: (selected) => set({ selected }),
  setHovered: (hovered) => set((s) => (s.hovered === hovered ? s : { hovered })),
  setSceneReady: () => set({ sceneReady: true }),
  setIntroDone: () => set({ introDone: true }),
  setWebgl: (webgl) => set({ webgl }),
}));
