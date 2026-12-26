"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * Two interlocking rings, gold and heritage blue, for the partnerships
 * section. Institutional collaboration, stated once and quietly.
 */

function StudioEnvironment() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const target = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = target.texture;
    return () => {
      target.dispose();
      pmrem.dispose();
      scene.environment = null;
    };
  }, [gl, scene]);
  return null;
}

function Rings({ active }: { active: React.RefObject<boolean> }) {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!active.current || !group.current) return;
    // One slow axis only. Two would read as a spinning logo.
    group.current.rotation.y += delta * 0.22;
    group.current.rotation.x = Math.sin(Date.now() * 0.00012) * 0.14;
  });

  return (
    <group ref={group} rotation={[0.35, 0, 0.22]}>
      <mesh rotation={[0, 0, 0]} position={[-0.62, 0, 0]}>
        <torusGeometry args={[1.25, 0.2, 40, 160]} />
        <meshPhysicalMaterial
          color="#9a6f2e"
          metalness={1}
          roughness={0.17}
          clearcoat={0.7}
          clearcoatRoughness={0.2}
          envMapIntensity={1.7}
        />
      </mesh>

      <mesh rotation={[Math.PI / 2.1, 0.1, 0]} position={[0.62, 0, 0]}>
        <torusGeometry args={[1.25, 0.2, 40, 160]} />
        <meshPhysicalMaterial
          color="#124a6d"
          metalness={0.95}
          roughness={0.22}
          clearcoat={0.8}
          clearcoatRoughness={0.18}
          envMapIntensity={1.5}
        />
      </mesh>
    </group>
  );
}

export default function InterlockedRings() {
  const host = useRef<HTMLDivElement>(null);
  const active = useRef(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const conn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    if (conn?.saveData) return;
    const slowLink = /^(slow-)?2g$/.test(conn?.effectiveType ?? "");

    try {
      const c = document.createElement("canvas");
      if (!(c.getContext("webgl2") ?? c.getContext("webgl"))) return;
    } catch {
      return;
    }
    void slowLink;
    setReady(true);
  }, []);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        active.current = e.isIntersecting;
      },
      { rootMargin: "100px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={host} aria-hidden className="h-full w-full">
      {ready ? (
        <Canvas
          gl={{ antialias: true, alpha: true }}
          dpr={[1, 1.6]}
          camera={{ position: [0, 0, 5.6], fov: 40 }}
          style={{ pointerEvents: "none" }}
        >
          <StudioEnvironment />
          <ambientLight intensity={0.45} />
          <directionalLight position={[4, 4, 6]} intensity={2} color="#fff2d8" />
          <directionalLight position={[-5, -2, 2]} intensity={0.8} color="#155a83" />
          <Rings active={active} />
        </Canvas>
      ) : (
        /* Flat fallback: the same two rings, drawn once. */
        <svg viewBox="0 0 420 260" className="h-full w-full" aria-hidden>
          <defs>
            <linearGradient id="ring-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f9ddaa" />
              <stop offset="55%" stopColor="#d9a44b" />
              <stop offset="100%" stopColor="#8c6327" />
            </linearGradient>
            <linearGradient id="ring-blue" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#0b263d" />
              <stop offset="60%" stopColor="#155a83" />
              <stop offset="100%" stopColor="#2c7fae" />
            </linearGradient>
          </defs>
          <ellipse cx="165" cy="130" rx="92" ry="72" fill="none"
            stroke="url(#ring-gold)" strokeWidth="17" />
          <ellipse cx="255" cy="130" rx="92" ry="72" fill="none"
            stroke="url(#ring-blue)" strokeWidth="17" />
        </svg>
      )}
    </div>
  );
}
