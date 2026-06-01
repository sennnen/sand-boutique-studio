"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  DataTexture,
  DoubleSide,
  FloatType,
  Mesh,
  PlaneGeometry,
  RedFormat,
  ShaderMaterial,
} from "three";
import { waterFragmentShader, waterVertexShader } from "@/lib/water-shaders";

const MAP_SIZE = 128;
const PLANE_W = 20;
const PLANE_D = 12;

type Ripple = { x: number; z: number; time: number; strength: number };

function WaterMesh({ active, isMobile }: { active: boolean; isMobile: boolean }) {
  const meshRef = useRef<Mesh>(null);
  const ripples = useRef<Ripple[]>([]);
  const lastRipple = useRef(0);
  const { clock, raycaster, camera, pointer: r3Pointer } = useThree();

  const heightData = useMemo(() => new Float32Array(MAP_SIZE * MAP_SIZE), []);
  const heightTexture = useMemo(() => {
    const tex = new DataTexture(heightData, MAP_SIZE, MAP_SIZE, RedFormat, FloatType);
    tex.needsUpdate = true;
    return tex;
  }, [heightData]);

  const segs = isMobile ? [96, 64] : [160, 120];
  const geometry = useMemo(() => {
    const geo = new PlaneGeometry(PLANE_W, PLANE_D, segs[0], segs[1]);
    geo.rotateX(-Math.PI / 2.3);
    return geo;
  }, [segs]);

  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: waterVertexShader,
        fragmentShader: waterFragmentShader,
        uniforms: {
          uHeightmap: { value: heightTexture },
          uHeightScale: { value: 1.25 },
          uTime: { value: 0 },
          uCream: { value: [0.97, 0.95, 0.92] },
          uTeal: { value: [0.42, 0.68, 0.68] },
          uTealDeep: { value: [0.28, 0.52, 0.54] },
        },
        transparent: true,
        side: DoubleSide,
        depthWrite: false,
      }),
    [heightTexture],
  );

  useFrame(() => {
    if (!active || !meshRef.current) return;

    const t = clock.getElapsedTime();
    material.uniforms.uTime.value = t;

    raycaster.setFromCamera(r3Pointer, camera);
    const hits = raycaster.intersectObject(meshRef.current);
    if (hits.length > 0 && t - lastRipple.current > 0.04) {
      const p = hits[0].point;
      ripples.current.push({
        x: p.x,
        z: p.z,
        time: t,
        strength: isMobile ? 0.45 : 0.65,
      });
      lastRipple.current = t;
      if (ripples.current.length > 28) ripples.current.shift();
    }

    ripples.current = ripples.current.filter((r) => t - r.time < 4);

    for (let iy = 0; iy < MAP_SIZE; iy++) {
      for (let ix = 0; ix < MAP_SIZE; ix++) {
        const u = ix / (MAP_SIZE - 1);
        const v = iy / (MAP_SIZE - 1);
        const x = (u - 0.5) * PLANE_W;
        const z = (v - 0.5) * PLANE_D;

        let h =
          Math.sin(x * 0.4 + t * 0.45) * 0.035 +
          Math.cos(z * 0.35 + t * 0.38) * 0.03;

        for (const r of ripples.current) {
          const age = t - r.time;
          const dx = x - r.x;
          const dz = z - r.z;
          const dist = Math.sqrt(dx * dx + dz * dz);
          h +=
            Math.sin(dist * 6.5 - age * 5) *
            Math.exp(-dist * 0.55) *
            Math.exp(-age * 0.95) *
            r.strength;
        }

        heightData[iy * MAP_SIZE + ix] = h;
      }
    }
    heightTexture.needsUpdate = true;
  });

  return (
    <mesh ref={meshRef} geometry={geometry} material={material} position={[0, -0.5, 0]} />
  );
}

export default function WaterSea() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 bg-cream">
      <Canvas
        className="h-full w-full"
        camera={{ position: [0, 5.5, 9], fov: 38 }}
        dpr={isMobile ? [1, 1.25] : [1, 1.5]}
        gl={{
          antialias: !isMobile,
          alpha: true,
          powerPreference: "high-performance",
        }}
        frameloop={active ? "always" : "demand"}
      >
        <WaterMesh active={active} isMobile={isMobile} />
      </Canvas>
    </div>
  );
}
