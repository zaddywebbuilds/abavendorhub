"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { createGoldenMaterial, type GoldenUniforms } from "./goldenMaterial";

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
  tubularSegments: number;
  radialSegments: number;
  radius: number;
}

function Ribbon({
  progress,
  active,
  curve,
  tubularSegments,
  radialSegments,
  radius,
}: RibbonProps) {
  const uniformsRef = useRef<GoldenUniforms | null>(null);
  const smoothed = useRef(0);

  const { material, uniforms } = useMemo(() => createGoldenMaterial(), []);
  uniformsRef.current = uniforms;

  const geometry = useMemo(() => {
    const g = new THREE.TubeGeometry(
      curve,
      tubularSegments,
      radius,
      radialSegments,
      false,
    );

    // Explicit path coordinates.
    //
    // We do not read uv.x here: Three only declares the `uv` attribute in the
    // vertex shader when a material actually samples a map, and this one does
    // not. TubeGeometry emits its vertices as (tubularSegments + 1) rings of
    // (radialSegments + 1) vertices, so the position along the spline and the
    // position around the tube are both known exactly.
    const rings = tubularSegments + 1;
    const perRing = radialSegments + 1;
    const path = new Float32Array(rings * perRing);
    const round = new Float32Array(rings * perRing);

    for (let i = 0; i < rings; i++) {
      for (let j = 0; j < perRing; j++) {
        const k = i * perRing + j;
        path[k] = i / tubularSegments;
        round[k] = j / radialSegments;
      }
    }

    g.setAttribute("aPath", new THREE.BufferAttribute(path, 1));
    g.setAttribute("aRound", new THREE.BufferAttribute(round, 1));
    return g;
  }, [curve, tubularSegments, radius, radialSegments]);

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
  radius?: number;
  quality?: "high" | "low";
}

export default function GoldenRibbonScene({
  progress,
  active,
  points,
  radius = 0.05,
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

  const tubularSegments = quality === "high" ? 420 : 170;
  const radialSegments = quality === "high" ? 20 : 10;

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
      // Only draw when something changed; `invalidate` is driven by scroll.
      frameloop="always"
      style={{ pointerEvents: "none" }}
    >
      <StudioEnvironment />

      {/* Key, rim and fill. Restrained: the emissive pulse is the subject. */}
      <ambientLight intensity={0.12} />
      <directionalLight position={[4, 5, 6]} intensity={0.55} color="#fff0d2" />
      <directionalLight
        position={[-5, -2, 3]}
        intensity={0.5}
        color="#155a83"
      />

      <Ribbon
        progress={progress}
        active={active}
        curve={curve}
        tubularSegments={tubularSegments}
        radialSegments={radialSegments}
        radius={radius}
      />
    </Canvas>
  );
}
