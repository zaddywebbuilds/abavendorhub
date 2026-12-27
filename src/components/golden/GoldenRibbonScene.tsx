"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { createGoldenMaterial, type GoldenUniforms } from "./goldenMaterial";
import { ribbonBand } from "./tubeAlongCurve";

/* ------------------------------------------------------------------ env -- */

/**
 * Reflections. A metal with no environment renders black, so we generate a
 * small PMREM from Three's bundled RoomEnvironment. No HDR is fetched over the
 * network — important on a slow connection, and it keeps the static export
 * self-contained.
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

/* --------------------------------------------------------------- ribbon -- */

interface RibbonProps {
  /** Scroll progress through the host section, 0–1. */
  progress: React.RefObject<number>;
  /** Paused while the section is offscreen. */
  active: React.RefObject<boolean>;
  curve: THREE.CatmullRomCurve3;
  steps: number;
  width: number;
  thickness: number;
}

function Ribbon({ progress, active, curve, steps, width, thickness }: RibbonProps) {
  const uniformsRef = useRef<GoldenUniforms | null>(null);
  const smoothed = useRef(0);

  const { material, uniforms } = useMemo(() => createGoldenMaterial(), []);
  uniformsRef.current = uniforms;

  // A flat band, not a tube. The broad face takes the key light and the
  // narrow edge takes the rim, which is what gives it cast-metal weight; a
  // tube of the same mass reads as wire at any radius small enough to be
  // elegant. `ribbonBand` emits aPath / aRound for the pulse shader.
  const geometry = useMemo(
    () => ribbonBand(curve, steps, width, thickness, 0.55),
    [curve, steps, width, thickness],
  );

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((_, delta) => {
    if (!active.current) return;
    const u = uniformsRef.current;
    if (!u) return;

    // Critically damped follow, so the light never jumps when the user
    // flicks the scrollbar. Frame-rate independent.
    const target = progress.current;
    const k = 1 - Math.pow(0.0015, Math.min(delta, 0.1));
    smoothed.current += (target - smoothed.current) * k;

    // Run the pulse a little past both ends so it enters and exits cleanly
    // rather than appearing and vanishing mid-ribbon.
    u.uProgress.value = -0.12 + smoothed.current * 1.24;
  });

  return <mesh geometry={geometry} material={material} />;
}

/* ---------------------------------------------------------------- scene -- */

export interface GoldenRibbonSceneProps {
  progress: React.RefObject<number>;
  active: React.RefObject<boolean>;
  /** Control points in world space, shaping the sweep. */
  points: [number, number, number][];
  /** Face width of the band, in world units. */
  width?: number;
  quality?: "high" | "low";
}

export default function GoldenRibbonScene({
  progress,
  active,
  points,
  width = 0.46,
  quality = "high",
}: GoldenRibbonSceneProps) {
  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        points.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
        false,
        "centripetal",
        0.5,
      ),
    [points],
  );

  const steps = quality === "high" ? 400 : 170;

  return (
    <Canvas
      gl={{
        antialias: quality === "high",
        alpha: true,
        powerPreference: "high-performance",
      }}
      // Cap the pixel ratio: a 3× phone screen is not worth 9× the fragments.
      dpr={quality === "high" ? [1, 1.75] : [1, 1.25]}
      camera={{ position: [0, 0, 5.4], fov: 42 }}
      frameloop="always"
      style={{ pointerEvents: "none" }}
    >
      <StudioEnvironment />

      {/* Enough light to read as polished metal before the pulse arrives.
          The emissive travelling edge is still the brightest thing here. */}
      <ambientLight intensity={0.3} />
      <directionalLight position={[4, 5, 6]} intensity={1.5} color="#fff0d2" />
      <directionalLight position={[-5, -2, 3]} intensity={0.9} color="#2f7fb5" />
      <directionalLight position={[0, -4, 2]} intensity={0.6} color="#ff914d" />
      <directionalLight position={[-2, 3, -4]} intensity={1.1} color="#fff6e4" />

      <Ribbon
        progress={progress}
        active={active}
        curve={curve}
        steps={steps}
        width={width}
        thickness={width * 0.17}
      />
    </Canvas>
  );
}
