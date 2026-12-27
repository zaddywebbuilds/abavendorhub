import * as THREE from "three";

/**
 * The Golden Connection material.
 *
 * A physically based gold, with a luminous pulse injected into the emissive
 * term. The pulse is positioned by `uProgress` in path coordinates (0 at the
 * start of the ribbon, 1 at the end), so it travels along the geometry rather
 * than across the screen — it follows curves correctly because TubeGeometry
 * lays uv.x out along the spline.
 *
 * Deliberately: one concentrated leading edge, a soft halo, and a long
 * trailing decay. No flashing, no neon. Architectural lighting, not signage.
 */

export interface GoldenUniforms {
  uProgress: { value: number };
  uIntensity: { value: number };
  uLeadColor: { value: THREE.Color };
  uGlowColor: { value: THREE.Color };
}

export function createGoldenMaterial(): {
  material: THREE.MeshPhysicalMaterial;
  uniforms: GoldenUniforms;
} {
  const uniforms: GoldenUniforms = {
    uProgress: { value: 0 },
    uIntensity: { value: 1 },
    // Warm white core fading into the brand's metallic gold.
    uLeadColor: { value: new THREE.Color("#fff3d4") },
    uGlowColor: { value: new THREE.Color("#f4c36a") },
  };

  const material = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#9b7224"),
    metalness: 1,
    roughness: 0.15,
    clearcoat: 0.9,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.9,
  });

  material.onBeforeCompile = (shader) => {
    shader.uniforms.uProgress = uniforms.uProgress;
    shader.uniforms.uIntensity = uniforms.uIntensity;
    shader.uniforms.uLeadColor = uniforms.uLeadColor;
    shader.uniforms.uGlowColor = uniforms.uGlowColor;

    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
         attribute float aPath;
         attribute float aRound;
         varying float vPath;
         varying float vRound;`,
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
         vPath = aPath;
         vRound = aRound;`,
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
         varying float vPath;
         varying float vRound;
         uniform float uProgress;
         uniform float uIntensity;
         uniform vec3 uLeadColor;
         uniform vec3 uGlowColor;`,
      )
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>

         // Signed distance behind the leading edge, in path units.
         float d = uProgress - vPath;

         // Leading edge: one tight Gaussian centred on the pulse, falling
         // off a little more slowly behind it than in front, so the edge
         // reads as travelling rather than symmetrical.
         float sigma = d > 0.0 ? 0.014 : 0.007;
         float lead = exp(-pow(d / sigma, 2.0));

         // Trailing illumination: only behind the pulse, decaying smoothly.
         float trail = d > 0.0 ? exp(-d / 0.15) * 0.34 : 0.0;

         // Broad halo so the ribbon reads as lit, not painted.
         float halo = exp(-pow(d / 0.22, 2.0)) * 0.10;

         // The band's far side catches less of the internal light, and a
         // fine ripple around the section reads as a brushed finish
         // rather than a uniform coating.
         float facing = 0.55 + 0.45 * abs(cos(vRound * 6.2831853));
         float brushed = 0.92 + 0.08 * sin(vRound * 125.6637);
         facing *= brushed;

         float energy = (lead * 0.85 + trail + halo) * facing * uIntensity;

         vec3 pulse = mix(uGlowColor, uLeadColor, clamp(lead, 0.0, 1.0));
         totalEmissiveRadiance += pulse * energy;

         // A faint standing sheen so the band is visibly metal even
         // before the pulse arrives.
         totalEmissiveRadiance += uGlowColor * 0.05 * facing;`,
      );
  };

  // Lets React Three Fiber tell instances apart when we swap materials.
  material.customProgramCacheKey = () => "golden-connection-v2";

  return { material, uniforms };
}
