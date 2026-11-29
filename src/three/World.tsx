import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useWorld } from "@/store/useWorld";
import { ISLANDS } from "@/data/islands";
import { Airship } from "./Airship";
import { CafeLighting } from "./CafeLighting";
import { CloudLayer } from "./CloudLayer";
import { DayNightController } from "./DayNightController";
import { FloatingIsland } from "./FloatingIsland";
import { FloatingParticles } from "./FloatingParticles";
import { IslandCamera } from "./IslandCamera";
import { IslandPin } from "./IslandPin";
import { SkyEnvironment } from "./SkyEnvironment";
import { CafeIsland } from "./islands/CafeIsland";
import { GardenIsland } from "./islands/GardenIsland";
import { RoasteryIsland } from "./islands/RoasteryIsland";
import { TerraceIsland } from "./islands/TerraceIsland";
import { getQuality } from "./quality";

/** Signals the loading screen once a few frames have rendered. */
function ReadyNotifier() {
  const frames = useRef(0);
  useFrame(() => {
    if (frames.current > 8) return;
    frames.current++;
    if (frames.current === 8) useWorld.getState().setSceneReady();
  });
  return null;
}

const info = (id: string) => ISLANDS.find((i) => i.id === id)!;

export default function World() {
  const q = getQuality();
  const cafe = info("cafe");
  const garden = info("garden");
  const roastery = info("roastery");
  const terrace = info("terrace");

  return (
    <>
      <fog attach="fog" args={["#e9d3d2", 55, 240]} />
      <DayNightController />
      <IslandCamera />
      <SkyEnvironment />
      <CafeLighting />
      <CloudLayer />
      <FloatingParticles />

      <FloatingIsland
        id="cafe"
        position={cafe.position}
        radius={cafe.radius}
        depth={6}
        seed={1}
        stoneArc={[0.12 * Math.PI, 0.88 * Math.PI]}
        stoneCount={q.mobile ? 10 : 15}
        driftwood
        vineCount={q.mobile ? 4 : 7}
        shadows={q.shadows}
      >
        <CafeIsland />
        <IslandPin id="cafe" y={7} />
      </FloatingIsland>

      <FloatingIsland
        id="garden"
        position={garden.position}
        radius={garden.radius}
        depth={4.2}
        seed={4}
        phase={1.7}
        stoneArc={[0.2 * Math.PI, 0.8 * Math.PI]}
        stoneCount={7}
        vineCount={4}
      >
        <GardenIsland />
        <IslandPin id="garden" y={3.8} />
      </FloatingIsland>

      <FloatingIsland
        id="roastery"
        position={roastery.position}
        radius={roastery.radius}
        depth={3.8}
        seed={7}
        phase={3.1}
        stoneArc={[0.25 * Math.PI, 0.75 * Math.PI]}
        stoneCount={5}
        vineCount={3}
      >
        <RoasteryIsland />
        <IslandPin id="roastery" y={3.8} />
      </FloatingIsland>

      <FloatingIsland
        id="terrace"
        position={terrace.position}
        radius={terrace.radius}
        depth={4.4}
        seed={9}
        phase={4.6}
        stoneArc={[0.15 * Math.PI, 0.85 * Math.PI]}
        stoneCount={7}
        vineCount={4}
      >
        <TerraceIsland />
        <IslandPin id="terrace" y={4.8} />
      </FloatingIsland>

      <Airship />
      <ReadyNotifier />
    </>
  );
}
