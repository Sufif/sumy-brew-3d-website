import { Html } from "@react-three/drei";
import { getIsland } from "@/data/islands";
import { useWorld, type IslandId } from "@/store/useWorld";

/** Floating label that follows an island. Always visible in the islands view, otherwise on hover. */
export function IslandPin({ id, y }: { id: IslandId; y: number }) {
  const view = useWorld((s) => s.view);
  const hovered = useWorld((s) => s.hovered);
  const selected = useWorld((s) => s.selected);
  const show = view === "islands" || hovered === id;
  return (
    <Html position={[0, y, 0]} center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
      <button
        type="button"
        className="island-pin"
        data-active={selected === id}
        tabIndex={show ? 0 : -1}
        aria-label={`Visit ${getIsland(id).name}`}
        style={{ opacity: show ? 1 : 0, pointerEvents: show ? "auto" : "none" }}
        onClick={() => useWorld.getState().select(id)}
      >
        {getIsland(id).name}
      </button>
    </Html>
  );
}
