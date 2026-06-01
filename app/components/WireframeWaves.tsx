"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import { PlaneGeometry } from "three";
import type { Mesh } from "three";

type WavesMeshProps = { widthSegs: number; heightSegs: number; active: boolean };

function WavesMesh({ widthSegs, heightSegs, active }: WavesMeshProps) {
  const meshRef = useRef<Mesh>(null);
  const geometry = useMemo(() => {
    const geo = new PlaneGeometry(16, 10, widthSegs, heightSegs);
    geo.rotateX(-Math.PI / 2.4);
    return geo;
  }, [widthSegs, heightSegs]);
  const basePositions = useMemo(() => new Float32Array(geometry.attributes.position.array), [geometry]);
  useFrame((state) => {
    if (!active || !meshRef.current) return;
    const pos = geometry.attributes.position;
    const t = state.clock.elapsedTime * 0.35;
    for (let i = 0; i < pos.count; i++) {
      const x = basePositions[i * 3];
      const z = basePositions[i * 3 + 2];
      const wave = Math.sin(x * 0.55 + t) * 0.22 + Math.cos(z * 0.45 + t * 0.85) * 0.16 + Math.sin((x + z) * 0.3 + t * 1.1) * 0.08;
      pos.setY(i, basePositions[i * 3 + 1] + wave);
    }
    pos.needsUpdate = true;
  });
  return (
    <mesh ref={meshRef} geometry={geometry} position={[0, -0.6, 0]}>
      <meshBasicMaterial color="#5e8f9b" wireframe transparent opacity={0.42} />
    </mesh>
  );
}

function Scene({ active, isMobile }: { active: boolean; isMobile: boolean }) {
  const segs: [number, number] = isMobile ? [28, 18] : [56, 36];
  return (
    <>
      <color attach="background" args={["#faf7f2"]} />
      <fog attach="fog" args={["#faf7f2", 8, 22]} />
      <WavesMesh widthSegs={segs[0]} heightSegs={segs[1]} active={active} />
    </>
  );
}

export default function WireframeWaves() {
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
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: 0.05 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={containerRef} className="absolute inset-0">
      <Canvas className="h-full w-full" camera={{ position: [0, 3.2, 7.5], fov: 42 }} dpr={isMobile ? [1, 1.25] : [1, 1.5]} gl={{ antialias: !isMobile, alpha: false, powerPreference: "high-performance" }} frameloop={active ? "always" : "demand"}>
        <Scene active={active} isMobile={isMobile} />
      </Canvas>
    </div>
  );
}
