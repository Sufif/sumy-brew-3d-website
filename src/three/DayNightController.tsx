import { MathUtils } from "three";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { useWorld } from "@/store/useWorld";
import { DAY_KEY_POS, env, MOON_POS, NIGHT_KEY_POS, PAL, SUN_POS } from "./env";
import { M } from "./materials";

type PalKey = keyof typeof PAL.day;
const COLOR_MAP: [PalKey, THREE.Color][] = [
  ["horizon", env.skyHorizon],
  ["top", env.skyTop],
  ["low", env.skyLow],
  ["glow", env.glow],
  ["fog", env.fog],
  ["cloud", env.cloud],
  ["cloudEm", env.cloudEmissive],
  ["hemiSky", env.hemiSky],
  ["hemiGround", env.hemiGround],
  ["key", env.keyColor],
  ["rim", env.rimColor],
];

const sunN = SUN_POS.clone().normalize();
const moonN = MOON_POS.clone().normalize();

/**
 * Smoothly animates the shared environment between day, sunset (final section) and night.
 * Runs before everything else (negative priority) so all consumers read fresh values.
 */
export function DayNightController() {
  const scene = useThree((s) => s.scene);

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const st = useWorld.getState();
    env.night = MathUtils.damp(env.night, st.night ? 1 : 0, 1.5, dt);
    env.warm = MathUtils.damp(env.warm, st.view === "final" ? 1 : 0, 1.2, dt);
    const n = env.night * env.night * (3 - 2 * env.night);
    const w = env.warm * 0.85;

    for (const [key, out] of COLOR_MAP) {
      out.copy(PAL.day[key]).lerp(PAL.sunset[key], w).lerp(PAL.night[key], n);
    }
    if (scene.fog) (scene.fog as THREE.Fog).color.copy(env.fog);

    env.keyPos.copy(DAY_KEY_POS).lerp(NIGHT_KEY_POS, n);
    env.sunDir.copy(sunN).lerp(moonN, n).normalize();

    M.window.emissiveIntensity = 0.55 + 1.9 * n;
    M.lantern.emissiveIntensity = 0.6 + 1.7 * n;
    M.sign.emissiveIntensity = 0.2 + 0.9 * n;
    M.balloon.emissiveIntensity = 0.05 + 0.5 * n;
    M.glowSprite.opacity = 0.14 + 0.6 * n + env.warm * 0.08;
    M.cloud.color.copy(env.cloud);
    M.cloud.emissive.copy(env.cloudEmissive);
    M.cloud.emissiveIntensity = 0.35 + 0.15 * n;
    M.cotton.emissiveIntensity = 0.18 + 0.12 * n;
    M.cottonPink.emissiveIntensity = 0.18 + 0.12 * n;
  }, -1);

  return null;
}
