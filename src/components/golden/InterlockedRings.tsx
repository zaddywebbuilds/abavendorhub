"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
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

  useFrame((state, delta) => {
    if (!active.current || !group.current) return;
    // One slow axis only. Two would read as a spinning logo.
    group.current.rotation.y += delta * 0.11;
    group.current.rotation.x =
      0.26 + Math.sin(state.clock.elapsedTime * 0.14) * 0.07;
  });

  return (
    <group ref={group} rotation={[0.26, 0, 0.16]}>
      {/* Two true chain links: one ring in the XY plane, one in YZ, offset
          along X by rather less than their diameter so they pass through
          each other. Thick enough to read as cast metal, which the board
          shows and a slender torus never will. */}
      <mesh position={[-0.66, 0, 0]}>
        <torusGeometry args={[1.22, 0.36, 64, 256]} />
        <meshPhysicalMaterial
          color="#c08f36"
          metalness={1}
          roughness={0.11}
          clearcoat={1}
          clearcoatRoughness={0.06}
          envMapIntensity={2.6}
          reflectivity={1}
        />
      </mesh>

      <mesh position={[0.66, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[1.22, 0.36, 64, 256]} />
        <meshPhysicalMaterial
          color="#17496f"
          metalness={1}
          roughness={0.13}
          clearcoat={1}
          clearcoatRoughness={0.07}
          envMapIntensity={2.3}
          reflectivity={1}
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
          <ambientLight intensity={0.34} />
          <directionalLight position={[4, 5, 6]} intensity={2.4} color="#fff2d8" />
          <directionalLight position={[-5, -1, 2]} intensity={1.1} color="#2f7fb5" />
          <directionalLight position={[-1.5, 4, -4]} intensity={1.6} color="#f4c36a" />
          <pointLight position={[0, -2.6, 2.6]} intensity={11} color="#ff914d" distance={10} />
          <pointLight position={[2.6, 1.2, -2.5]} intensity={7} color="#cfe4f5" distance={10} />
          <Rings active={active} />
          <ContactShadows
            position={[0, -1.95, 0]}
            opacity={0.5}
            scale={9}
            blur={2.8}
            far={4}
            color="#000814"
          />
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
