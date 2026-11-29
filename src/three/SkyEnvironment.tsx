import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { env, MOON_POS, SUN_POS } from "./env";
import { getQuality } from "./quality";
import { glowTexture, moonTexture } from "./textures";
import { mulberry32 } from "./geometries";

const vert = /* glsl */ `
varying vec3 vDir;
void main(){
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const frag = /* glsl */ `
uniform vec3 uTop; uniform vec3 uLow; uniform vec3 uHorizon; uniform vec3 uGlow; uniform vec3 uSunDir;
varying vec3 vDir;
void main(){
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 col = mix(uLow, uHorizon, smoothstep(-0.8, -0.32, h));
  col = mix(col, uTop, smoothstep(-0.3, 0.1, h));
  float s = max(dot(d, normalize(uSunDir)), 0.0);
  col += uGlow * (pow(s, 6.0) * 0.2 + pow(s, 64.0) * 0.4);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;

/** Gradient sky dome + sun, moon and stars. Colours come from the shared day/night env. */
export function SkyEnvironment() {
  const q = getQuality();
  const group = useRef<THREE.Group>(null);
  const sun = useRef<THREE.Sprite>(null);
  const moon = useRef<THREE.Sprite>(null);
  const moonGlow = useRef<THREE.Sprite>(null);
  const stars = useRef<THREE.Points>(null);

  const skyMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTop: { value: env.skyTop },
          uHorizon: { value: env.skyHorizon },
          uLow: { value: env.skyLow },
          uGlow: { value: env.glow },
          uSunDir: { value: env.sunDir },
        },
        vertexShader: vert,
        fragmentShader: frag,
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        toneMapped: false,
      }),
    []
  );

  const starGeo = useMemo(() => {
    const rnd = mulberry32(99);
    const pos = new Float32Array(q.stars * 3);
    for (let i = 0; i < q.stars; i++) {
      const th = rnd() * Math.PI * 2;
      const y = -0.5 + rnd() * 1.5;
      const r = Math.sqrt(1 - y * y);
      pos[i * 3] = Math.cos(th) * r * 450;
      pos[i * 3 + 1] = y * 450;
      pos[i * 3 + 2] = Math.sin(th) * r * 450;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, [q.stars]);
  const starMat = useMemo(
    () =>
      new THREE.PointsMaterial({
        size: 2.4,
        sizeAttenuation: false,
        map: glowTexture(),
        transparent: true,
        opacity: 0,
        depthWrite: false,
        fog: false,
        color: "#fff6e0",
      }),
    []
  );
  const sunMat = useMemo(
    () => new THREE.SpriteMaterial({ map: glowTexture(), color: "#ffe0a0", transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }),
    []
  );
  const moonMat = useMemo(
    () => new THREE.SpriteMaterial({ map: moonTexture(), transparent: true, depthWrite: false, fog: false, opacity: 0 }),
    []
  );
  const moonGlowMat = useMemo(
    () => new THREE.SpriteMaterial({ map: glowTexture(), color: "#b9b4ff", transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, opacity: 0 }),
    []
  );

  useEffect(
    () => () => {
      skyMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      sunMat.dispose();
      moonMat.dispose();
      moonGlowMat.dispose();
    },
    [skyMat, starGeo, starMat, sunMat, moonMat, moonGlowMat]
  );

  useFrame(({ camera, clock }) => {
    group.current?.position.copy(camera.position);
    const n = env.night;
    const day = 1 - n;
    sunMat.opacity = day * (0.5 + env.warm * 0.2);
    moonMat.opacity = n;
    moonGlowMat.opacity = n * 0.4;
    starMat.opacity = n * (0.75 + 0.25 * Math.sin(clock.elapsedTime * 1.3));
    if (stars.current) stars.current.rotation.y = clock.elapsedTime * 0.002;
    const sw = 100 + env.warm * 50;
    sun.current?.scale.set(sw, sw, 1);
  });

  return (
    <group ref={group} renderOrder={-10}>
      <mesh material={skyMat} renderOrder={-10} frustumCulled={false}>
        <sphereGeometry args={[500, 24, 16]} />
      </mesh>
      <points ref={stars} geometry={starGeo} material={starMat} frustumCulled={false} renderOrder={-9} />
      <sprite ref={sun} material={sunMat} position={SUN_POS} scale={[150, 150, 1]} renderOrder={-8} />
      <sprite ref={moonGlow} material={moonGlowMat} position={MOON_POS} scale={[90, 90, 1]} renderOrder={-8} />
      <sprite ref={moon} material={moonMat} position={MOON_POS} scale={[36, 36, 1]} renderOrder={-7} />
    </group>
  );
}
