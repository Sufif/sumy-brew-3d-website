import * as THREE from "three";

/**
 * Mutable shared environment state. Updated once per frame by DayNightController,
 * read by sky, lights, clouds etc. (no React re-renders involved).
 */
export const env = {
  night: 0, // 0 = day, 1 = night (eased)
  warm: 0, // 0..1 sunset warmth (final section)
  skyTop: new THREE.Color("#8dbbea"),
  skyHorizon: new THREE.Color("#fce3cf"),
  skyLow: new THREE.Color("#b9c9ec"),
  glow: new THREE.Color("#ffd58a"),
  fog: new THREE.Color("#f6d9cf"),
  cloud: new THREE.Color("#fff4ec"),
  cloudEmissive: new THREE.Color("#ffd9c4"),
  hemiSky: new THREE.Color("#cfe4ff"),
  hemiGround: new THREE.Color("#f5c9a6"),
  keyColor: new THREE.Color("#ffe2b8"),
  rimColor: new THREE.Color("#ffc9a0"),
  keyPos: new THREE.Vector3(-10, 12, 9),
  sunDir: new THREE.Vector3(-0.35, 0.15, -0.9),
};

export const PAL = {
  day: {
    top: new THREE.Color("#7fb2e8"),
    low: new THREE.Color("#b9c9ec"),
    horizon: new THREE.Color("#fcdcc8"),
    glow: new THREE.Color("#ffd58a"),
    fog: new THREE.Color("#e9d3d2"),
    cloud: new THREE.Color("#fff4ec"),
    cloudEm: new THREE.Color("#ffd9c4"),
    hemiSky: new THREE.Color("#cfe4ff"),
    hemiGround: new THREE.Color("#f5c9a6"),
    key: new THREE.Color("#ffe2b8"),
    rim: new THREE.Color("#ffc9a0"),
  },
  sunset: {
    top: new THREE.Color("#8c9bda"),
    low: new THREE.Color("#d7a4b8"),
    horizon: new THREE.Color("#ffb48a"),
    glow: new THREE.Color("#ffab55"),
    fog: new THREE.Color("#f0b4a0"),
    cloud: new THREE.Color("#ffd9c4"),
    cloudEm: new THREE.Color("#ff9f78"),
    hemiSky: new THREE.Color("#e6d0e8"),
    hemiGround: new THREE.Color("#f0a778"),
    key: new THREE.Color("#ffc07a"),
    rim: new THREE.Color("#ff9a7a"),
  },
  night: {
    top: new THREE.Color("#151c40"),
    low: new THREE.Color("#2a2860"),
    horizon: new THREE.Color("#5a4a8c"),
    glow: new THREE.Color("#8e86d6"),
    fog: new THREE.Color("#3a3566"),
    cloud: new THREE.Color("#9a96cc"),
    cloudEm: new THREE.Color("#4a4786"),
    hemiSky: new THREE.Color("#5a66aa"),
    hemiGround: new THREE.Color("#46386e"),
    key: new THREE.Color("#9fb4ff"),
    rim: new THREE.Color("#8a7bd0"),
  },
};

export const DAY_KEY_POS = new THREE.Vector3(-10, 12, 9);
export const NIGHT_KEY_POS = new THREE.Vector3(9, 14, 6);
export const SUN_POS = new THREE.Vector3(-150, -6, -300);
export const MOON_POS = new THREE.Vector3(-105, 6, -290);

export const pointer = { x: 0, y: 0 };
