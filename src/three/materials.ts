import * as THREE from "three";
import {
  glowTexture,
  rockTexture,
  shingleTexture,
  signTexture,
  stripeTexture,
  stuccoTexture,
  woodTexture,
} from "./textures";

const std = (o: THREE.MeshStandardMaterialParameters) =>
  new THREE.MeshStandardMaterial({ roughness: 0.88, metalness: 0, ...o });

const shingle = shingleTexture();
shingle.repeat.set(7, 3);
const rock = rockTexture();
rock.repeat.set(1, 1);

/** Shared materials — created once, reused by every component. */
export const M = {
  cream: std({ map: stuccoTexture() }),
  pink: std({ map: stuccoTexture(), color: "#f6cfd8" }),
  gold: std({ color: "#e6b65c", metalness: 0.55, roughness: 0.35 }),
  wood: std({ map: woodTexture() }),
  woodLight: std({ map: woodTexture(), color: "#f1d3a8" }),
  woodDark: std({ map: woodTexture(), color: "#c79a78" }),
  shingle: std({ map: shingle }),
  shingleGold: std({ map: shingle, color: "#f2c27e" }),
  brick: std({ map: stuccoTexture(), color: "#c88a6a" }),
  stone: std({ color: "#d3cab8" }),
  stoneDark: std({ color: "#b9b0a0" }),
  grass: std({ color: "#8fbb66", roughness: 1 }),
  moss: std({ color: "#76a450", roughness: 1 }),
  rock: std({ map: rock, vertexColors: true, flatShading: true, roughness: 1, emissive: new THREE.Color("#7a4630"), emissiveIntensity: 0.3 }),
  leaf: std({ color: "#5f9b4a" }),
  leafDark: std({ color: "#3f7c3a" }),
  vine: std({ color: "#4f8c43" }),
  cotton: std({ color: "#fff6f0", emissive: new THREE.Color("#ffe6e0"), emissiveIntensity: 0.18, roughness: 1 }),
  cottonPink: std({ color: "#fbe0e6", emissive: new THREE.Color("#ffd2dc"), emissiveIntensity: 0.18, roughness: 1 }),
  pot: std({ color: "#ecdcc6" }),
  terracotta: std({ color: "#c9805a" }),
  window: std({
    color: "#ffd89a",
    emissive: new THREE.Color("#ffb347"),
    emissiveIntensity: 0.7,
    roughness: 0.3,
  }),
  lantern: std({
    color: "#ffe2a8",
    emissive: new THREE.Color("#ffbd55"),
    emissiveIntensity: 0.8,
  }),
  glassDome: new THREE.MeshStandardMaterial({
    color: "#d6ebf7",
    transparent: true,
    opacity: 0.55,
    roughness: 0.15,
    metalness: 0.1,
    side: THREE.DoubleSide,
    depthWrite: false,
  }),
  rope: std({ color: "#e8d3a2" }),
  balloon: std({ color: "#f8e8c8", roughness: 0.7, emissive: new THREE.Color("#ffd9a0"), emissiveIntensity: 0.05 }),
  hull: std({ map: woodTexture(), color: "#f0c9a0", side: THREE.DoubleSide }),
  awningPink: std({ color: "#e9aaa3" }),
  awningCream: std({ color: "#fff1d6" }),
  awningGold: std({ color: "#f1d79c" }),
  awningPinkStripe: std({ map: stripeTexture("#e9aaa3", "#fff1d6", 6), side: THREE.DoubleSide }),
  awningGoldStripe: std({ map: stripeTexture("#f1d79c", "#fff4de", 6), side: THREE.DoubleSide }),
  sign: std({
    map: signTexture("Sumy Brew"),
    transparent: true,
    emissive: new THREE.Color("#ffc86a"),
    emissiveMap: signTexture("Sumy Brew"),
    emissiveIntensity: 0.25,
  }),
  ceramic: std({ color: "#fffaf2", roughness: 0.4 }),
  coffee: std({ color: "#5a3622", roughness: 0.3 }),
  copper: std({ color: "#c57b4b", metalness: 0.6, roughness: 0.4 }),
  sack: std({ color: "#dcc197" }),
  water: new THREE.MeshStandardMaterial({ color: "#d4ecff", transparent: true, opacity: 0.8, roughness: 0.1 }),
  steam: new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.3, depthWrite: false }),
  flower: std({ color: "#ffffff", roughness: 0.7 }),
  cloud: new THREE.MeshLambertMaterial({ color: "#fff4ec", emissive: new THREE.Color("#ffd9c4"), emissiveIntensity: 0.35 }),
  glowSprite: new THREE.SpriteMaterial({
    map: glowTexture(),
    color: "#ffc36b",
    transparent: true,
    opacity: 0.35,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }),
};
