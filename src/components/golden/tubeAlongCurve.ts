import * as THREE from "three";

/**
 * A tube swept along a curve whose radius varies over its length.
 *
 * Three's own TubeGeometry holds the radius constant, which is no use for a
 * trunk, a tusk or a tail — the forms that make an elephant read as sculpture
 * rather than as a row of spheres. This walks the curve with a Frenet frame
 * and emits rings of the requested radius at each step.
 *
 * `closed` caps nothing; the ends are left open because every use here either
 * buries the end inside another mass or tapers it to a point.
 */
export function taperedTube(
  curve: THREE.Curve<THREE.Vector3>,
  steps: number,
  radial: number,
  radiusAt: (t: number) => number,
): THREE.BufferGeometry {
  const frames = curve.computeFrenetFrames(steps, false);
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  const point = new THREE.Vector3();
  const normal = new THREE.Vector3();

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    curve.getPointAt(t, point);
    const r = radiusAt(t);
    const N = frames.normals[i];
    const B = frames.binormals[i];

    for (let j = 0; j <= radial; j++) {
      const v = (j / radial) * Math.PI * 2;
      const sin = Math.sin(v);
      const cos = -Math.cos(v);

      normal.set(cos * N.x + sin * B.x, cos * N.y + sin * B.y, cos * N.z + sin * B.z);
      normal.normalize();

      positions.push(point.x + r * normal.x, point.y + r * normal.y, point.z + r * normal.z);
      normals.push(normal.x, normal.y, normal.z);
      uvs.push(t, j / radial);
    }
  }

  const perRing = radial + 1;
  for (let i = 0; i < steps; i++) {
    for (let j = 0; j < radial; j++) {
      const a = i * perRing + j;
      const b = (i + 1) * perRing + j;
      const c = (i + 1) * perRing + j + 1;
      const d = i * perRing + j + 1;
      indices.push(a, b, d, b, c, d);
    }
  }

  const g = new THREE.BufferGeometry();
  g.setIndex(indices);
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  return g;
}

/**
 * A flat metallic band swept along a curve: the Golden Connection's actual
 * cross-section.
 *
 * A tube catches one highlight and reads as wire at any sensible radius. A
 * band has a broad face that takes the key light and a narrow edge that takes
 * the rim, which is what makes it read as a cast ribbon with real thickness.
 * The band twists slowly along its length so that face and edge trade places
 * as the eye travels, the way a dropped ribbon does.
 *
 * Emits `aPath` (0–1 along the sweep) and `aRound` (0–1 around the section)
 * for the pulse shader, because Three only declares `uv` when a material
 * samples a map and this one does not.
 */
export function ribbonBand(
  curve: THREE.Curve<THREE.Vector3>,
  steps: number,
  width: number,
  thickness: number,
  twistTurns: number,
): THREE.BufferGeometry {
  const frames = curve.computeFrenetFrames(steps, false);

  // A rounded rectangle, traced anticlockwise. Corner samples are what keep
  // the edge from reading as a hard black line when the band turns edge-on.
  const hw = width / 2;
  const ht = thickness / 2;
  const r = Math.min(ht * 0.9, hw * 0.25);
  const section: [number, number][] = [];
  const corners: [number, number, number][] = [
    [hw - r, ht - r, 0],
    [-(hw - r), ht - r, Math.PI / 2],
    [-(hw - r), -(ht - r), Math.PI],
    [hw - r, -(ht - r), (Math.PI * 3) / 2],
  ];
  for (const [cx, cy, a0] of corners) {
    for (let k = 0; k <= 3; k++) {
      const a = a0 + (k / 3) * (Math.PI / 2);
      section.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
  }
  const perRing = section.length;

  const positions: number[] = [];
  const paths: number[] = [];
  const rounds: number[] = [];
  const indices: number[] = [];

  const point = new THREE.Vector3();

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    curve.getPointAt(t, point);
    const N = frames.normals[i];
    const B = frames.binormals[i];

    // Ease the twist so the band lies flat where it enters and leaves.
    const twist = Math.sin(t * Math.PI) * twistTurns * Math.PI;
    const ct = Math.cos(twist);
    const st = Math.sin(twist);

    for (let j = 0; j < perRing; j++) {
      const [sx, sy] = section[j];
      // Rotate the section in its own plane, then place it on the frame.
      const u = sx * ct - sy * st;
      const v = sx * st + sy * ct;
      positions.push(
        point.x + u * N.x + v * B.x,
        point.y + u * N.y + v * B.y,
        point.z + u * N.z + v * B.z,
      );
      paths.push(t);
      rounds.push(j / perRing);
    }
  }

  for (let i = 0; i < steps; i++) {
    for (let j = 0; j < perRing; j++) {
      const jn = (j + 1) % perRing;
      const a = i * perRing + j;
      const b = (i + 1) * perRing + j;
      const c = (i + 1) * perRing + jn;
      const d = i * perRing + jn;
      indices.push(a, b, d, b, c, d);
    }
  }

  const g = new THREE.BufferGeometry();
  g.setIndex(indices);
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute("aPath", new THREE.Float32BufferAttribute(paths, 1));
  g.setAttribute("aRound", new THREE.Float32BufferAttribute(rounds, 1));
  g.computeVertexNormals();
  return g;
}
