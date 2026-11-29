import { useState } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { useWorld } from "@/store/useWorld";
import World from "./World";
import { getQuality } from "./quality";

/** Fixed full-screen canvas behind the page. Rendering pauses when the 3D is fully covered. */
export default function Scene() {
  const q = getQuality();
  const view = useWorld((s) => s.view);
  const [dpr, setDpr] = useState<[number, number]>(q.dpr);

  return (
    <div className="fixed inset-0 z-0" aria-hidden="true" role="presentation">
      <Canvas
        frameloop={view === "hidden" ? "never" : "always"}
        dpr={dpr}
        shadows={q.shadows}
        camera={{ fov: 38, near: 0.5, far: 1200, position: [5.5, 6, 13.5] }}
        gl={{ antialias: !q.mobile, powerPreference: "high-performance", alpha: false }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.NeutralToneMapping;
          gl.toneMappingExposure = 1;
        }}
      >
        <PerformanceMonitor
          onDecline={() => setDpr([1, 1])}
          flipflops={2}
        />
        <World />
      </Canvas>
    </div>
  );
}
