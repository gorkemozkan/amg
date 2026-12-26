import { BufferGeometry, Float32BufferAttribute } from "three";
import type { Vec3 } from "../core/primitives";
import { castToSkin, skinNormal } from "./skin";

export type SkinMesh = {
  points: Vec3[];
  normals: Vec3[];
  /** Three point numbers per triangle. */
  triangles: number[];
  /** Two point numbers per piece of the edge it was cut along. */
  edge: number[];
};

const ACROSS = 60;
const UPWARDS = 84;
const ALONG = 240;

/** Rays start on a small box inside the car and pass through a large one. */
const inner = { x: 0.45, low: 0.22, high: 0.6, rear: -1.7, front: 1.55 };
const outer = { x: 1, low: -0.25, high: 1.25, rear: -2.6, front: 2.45 };

const clamp = (value: number, low: number, high: number) =>
  Math.min(Math.max(value, low), high);

function throughBox(x: number, y: number, z: number): Vec3 {
  const from: Vec3 = [
    clamp(x, 0, inner.x),
    clamp(y, inner.low, inner.high),
    clamp(z, inner.rear, inner.front),
  ];
  return castToSkin(from, [x - from[0], y - from[1], z - from[2]]);
}

/** The left half of the whole skin. */
export function createSkin(): SkinMesh {
  const mesh: SkinMesh = { points: [], normals: [], triangles: [], edge: [] };
  const at = (from: number, to: number, share: number) =>
    from + (to - from) * share;
  const x = (share: number) => at(0, outer.x, share);
  const y = (share: number) => at(outer.low, outer.high, share);
  const z = (share: number) => at(outer.rear, outer.front, share);

  addGrid(mesh, ALONG, UPWARDS, (u, v) => throughBox(outer.x, y(v), z(1 - u)));
  addGrid(mesh, ACROSS, ALONG, (u, v) =>
    throughBox(x(u), outer.high, z(1 - v)),
  );
  addGrid(mesh, ACROSS, UPWARDS, (u, v) => throughBox(x(u), y(v), outer.front));
  addGrid(mesh, ACROSS, UPWARDS, (u, v) =>
    throughBox(x(1 - u), y(v), outer.rear),
  );
  return mesh;
}

function addGrid(
  mesh: SkinMesh,
  uCount: number,
  vCount: number,
  shape: (u: number, v: number) => Vec3,
) {
  const first = mesh.points.length;
  for (let i = 0; i <= uCount; i++) {
    for (let j = 0; j <= vCount; j++) {
      const point = shape(i / uCount, j / vCount);
      mesh.points.push(point);
      mesh.normals.push(skinNormal(point));
      if (i === uCount || j === vCount) continue;
      const a = first + i * (vCount + 1) + j;
      const b = a + vCount + 1;
      mesh.triangles.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
}

/** Negative inside the shape to cut out, positive outside. */
export type Field = (point: Vec3) => number;

/**
 * Cuts a mesh in two along the line where the field is zero. Both sides go on
 * using the same list of points; the new points on the cut are added to it.
 */
export function cut(
  mesh: SkinMesh,
  field: Field,
): { inside: SkinMesh; outside: SkinMesh } {
  const { points, normals, triangles } = mesh;
  const values = points.map(field);
  const inside: SkinMesh = { points, normals, triangles: [], edge: [] };
  const outside: SkinMesh = { points, normals, triangles: [], edge: [] };
  const crossings = new Map<string, number>();

  /** The point where the line between two corners is cut. */
  function crossing(from: number, to: number): number {
    const [a, b] = from < to ? [from, to] : [to, from];
    const key = `${a}-${b}`;
    const known = crossings.get(key);
    if (known !== undefined) return known;
    const share = values[a] / (values[a] - values[b]);
    points.push(blend(points[a], points[b], share));
    normals.push(blend(normals[a], normals[b], share));
    crossings.set(key, points.length - 1);
    return points.length - 1;
  }

  for (let index = 0; index < triangles.length; index += 3) {
    const corners = [
      triangles[index],
      triangles[index + 1],
      triangles[index + 2],
    ];
    const isWithin = corners.map((corner) => values[corner] < 0);
    const count = isWithin.filter(Boolean).length;
    if (count === 0 || count === 3) {
      (count === 3 ? inside : outside).triangles.push(...corners);
      continue;
    }
    // Turn the triangle until the corner that is on its own comes first.
    const lone = isWithin.indexOf(count === 1);
    const [a, b, c] = [0, 1, 2].map((turn) => corners[(lone + turn) % 3]);
    const [ab, ac] = [crossing(a, b), crossing(a, c)];
    const [tip, base] = count === 1 ? [inside, outside] : [outside, inside];
    tip.triangles.push(a, ab, ac);
    tip.edge.push(ab, ac);
    base.triangles.push(ab, b, c, ab, c, ac);
    base.edge.push(ac, ab);
  }
  return { inside, outside };
}

const blend = (from: Vec3, to: Vec3, share: number): Vec3 => [
  from[0] + (to[0] - from[0]) * share,
  from[1] + (to[1] - from[1]) * share,
  from[2] + (to[2] - from[2]) * share,
];

const sunk = (point: Vec3, normal: Vec3, depth: number): Vec3 => [
  point[0] - normal[0] * depth,
  point[1] - normal[1] * depth,
  point[2] - normal[2] * depth,
];

/** The mesh as geometry, sunk below the skin or raised when negative. */
export function toGeometry(mesh: SkinMesh, depth = 0): BufferGeometry {
  // The list of points is shared by all panels, so pick out the ones in use.
  const used = [...new Set(mesh.triangles)];
  const numbers = new Map(used.map((point, number) => [point, number]));
  const positions = used.flatMap((point) =>
    sunk(mesh.points[point], mesh.normals[point], depth),
  );
  const normals = used.flatMap((point) => mesh.normals[point]);

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new Float32BufferAttribute(normals, 3));
  geometry.setIndex(mesh.triangles.map((point) => numbers.get(point) ?? 0));
  return geometry;
}

/** The walls between the cut in the skin and a floor sunk below it. */
export function toWalls(mesh: SkinMesh, depth: number): BufferGeometry {
  const positions: number[] = [];
  for (let index = 0; index < mesh.edge.length; index += 2) {
    const [a, b] = [mesh.edge[index], mesh.edge[index + 1]];
    const [top, nextTop] = [mesh.points[a], mesh.points[b]];
    const bottom = sunk(top, mesh.normals[a], depth);
    const nextBottom = sunk(nextTop, mesh.normals[b], depth);
    positions.push(...top, ...nextTop, ...bottom);
    positions.push(...bottom, ...nextTop, ...nextBottom);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.computeVertexNormals();
  return geometry;
}
