"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * The homepage's signature sculpture.
 *
 * The brand's elephant lives inside a roundel, so the sculpture is that
 * roundel made monumental: a deep, bevelled medallion in midnight blue and
 * gold, carrying the real mark, lit like an architectural installation and
 * responding gently to the cursor.
 *
 * This is deliberately not a modelled elephant. The brief is explicit that a
 * poor-quality model should not ship, and no production GLB of the mark
 * exists. When one is commissioned it drops into this component and nothing
 * else changes.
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

function Medallion({ logoUrl }: { logoUrl: string }) {
  const group = useRef<THREE.Group>(null);
  const texture = useLoader(THREE.TextureLoader, logoUrl);

  useMemo(() => {
    texture.anisotropy = 8;
    texture.colorSpace = THREE.SRGBColorSpace;
  }, [texture]);

  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const k = 1 - Math.pow(0.002, Math.min(delta, 0.1));
    // Small amplitude. The sculpture must never fight the headline.
    const targetY = pointer.current.x * 0.22;
    const targetX = pointer.current.y * 0.13;
    g.rotation.y += (targetY - g.rotation.y) * k;
    g.rotation.x += (targetX - g.rotation.x) * k;
    g.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.045;
  });

  return (
    <group ref={group}>
      {/* The mark, inset into the face so the medallion reads as a bezel
          around it rather than a second ring competing with the logo's own. */}
      <mesh position={[0, 0, 0.179]}>
        <circleGeometry args={[1.04, 96]} />
        <meshStandardMaterial
          map={texture}
          transparent
          roughness={0.62}
          metalness={0.05}
        />
      </mesh>

      {/* Body of the medallion, deep and bevelled */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.33, 1.33, 0.34, 96]} />
        <meshPhysicalMaterial
          color="#0b263d"
          metalness={0.85}
          roughness={0.3}
          clearcoat={0.7}
          clearcoatRoughness={0.25}
          envMapIntensity={1.2}
        />
      </mesh>

      {/* Gold rim */}
      <mesh rotation={[0, 0, 0]}>
        <torusGeometry args={[1.37, 0.055, 24, 140]} />
        <meshPhysicalMaterial
          color="#9a6f2e"
          metalness={1}
          roughness={0.18}
          clearcoat={0.6}
          envMapIntensity={1.6}
        />
      </mesh>

      {/* Outer orbit ring, echoing the gold dots on the mark */}
      <mesh rotation={[Math.PI / 2.7, 0.3, 0]}>
        <torusGeometry args={[1.78, 0.014, 16, 160]} />
        <meshPhysicalMaterial
          color="#f4c36a"
          metalness={1}
          roughness={0.25}
          emissive="#f4c36a"
          emissiveIntensity={0.22}
          envMapIntensity={1.4}
        />
      </mesh>
    </group>
  );
}

export default function HeroMedallion({ logoUrl }: { logoUrl: string }) {
  const [ready, setReady] = useState(false);
  const [quality, setQuality] = useState<"high" | "low">("high");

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

    setQuality(slowLink || (navigator.hardwareConcurrency ?? 4) <= 4 ? "low" : "high");
    setReady(true);
  }, []);

  if (!ready) return null;

  return (
    <Canvas
      gl={{ antialias: quality === "high", alpha: true }}
      dpr={quality === "high" ? [1, 1.75] : [1, 1.25]}
      camera={{ position: [0, 0, 5], fov: 40 }}
      style={{ pointerEvents: "none" }}
    >
      <StudioEnvironment />
      <ambientLight intensity={0.3} />
      <directionalLight position={[3, 4, 6]} intensity={1.25} color="#fff2d8" />
      <directionalLight position={[-4, -1, 2]} intensity={0.55} color="#155a83" />
      <pointLight position={[1.5, -1, 2.5]} intensity={6} color="#ff914d" distance={8} />
      <Medallion logoUrl={logoUrl} />
    </Canvas>
  );
}
