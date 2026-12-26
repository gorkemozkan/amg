import {
  BufferGeometry,
  Float32BufferAttribute,
  InstancedMesh,
  Matrix3,
  Matrix4,
  Mesh,
  type Object3D,
  type Texture,
  Vector3,
} from "three";
import type { ToneName } from "./tones";

/** Set on every part material, so meshes that look alike can be joined. */
export type Surfacing = { tone: ToneName; map?: Texture };
export type BakedMesh = Surfacing & { key: string; geometry: BufferGeometry };

type Buffers = {
  positions: number[];
  normals: number[];
  uvs: number[];
  indices: number[];
};

/**
 * Joins the meshes below `root` into one per material. A still car then takes a
 * few hundred draw calls instead of about two thousand. Null when something
 * below is not drawn with a part material.
 */
export function bakeMeshes(root: Object3D): BakedMesh[] | null {
  root.updateWorldMatrix(true, true);
  const toRoot = root.matrixWorld.clone().invert();
  const joined = new Map<string, Surfacing & { buffers: Buffers }>();
  let isComplete = true;

  root.traverse((object) => {
    if (!(object instanceof Mesh)) return;
    const surfacing: Partial<Surfacing> = object.material.userData;
    const { tone, map } = surfacing;
    if (!tone) {
      isComplete = false;
      return;
    }
    const key = `${tone}${map?.uuid ?? ""}`;
    const target = joined.get(key) ?? {
      tone,
      map,
      buffers: { positions: [], normals: [], uvs: [], indices: [] },
    };
    joined.set(key, target);
    for (const matrix of placements(object)) {
      append(target.buffers, object.geometry, matrix.premultiply(toRoot));
    }
  });

  if (!isComplete) return null;
  return [...joined].map(([key, { tone, map, buffers }]) => ({
    key,
    tone,
    map,
    geometry: toGeometry(buffers),
  }));
}

function placements(mesh: Mesh): Matrix4[] {
  if (!(mesh instanceof InstancedMesh)) return [mesh.matrixWorld.clone()];
  return Array.from({ length: mesh.count }, (_, index) => {
    const matrix = new Matrix4();
    mesh.getMatrixAt(index, matrix);
    return matrix.premultiply(mesh.matrixWorld);
  });
}

function append(buffers: Buffers, geometry: BufferGeometry, matrix: Matrix4) {
  const { position, normal, uv } = geometry.attributes;
  const first = buffers.positions.length / 3;
  const normalMatrix = new Matrix3().getNormalMatrix(matrix);
  const point = new Vector3();
  for (let index = 0; index < position.count; index++) {
    point.fromBufferAttribute(position, index).applyMatrix4(matrix);
    buffers.positions.push(point.x, point.y, point.z);
    point.fromBufferAttribute(normal, index).applyNormalMatrix(normalMatrix);
    buffers.normals.push(point.x, point.y, point.z);
    buffers.uvs.push(uv?.getX(index) ?? 0, uv?.getY(index) ?? 0);
  }

  const count = geometry.index?.count ?? position.count;
  const at = (corner: number) =>
    first + (geometry.index ? geometry.index.getX(corner) : corner);
  // A mirrored shape is turned inside out, so its triangles run backwards.
  const [second, third] = matrix.determinant() < 0 ? [2, 1] : [1, 2];
  for (let corner = 0; corner < count; corner += 3) {
    buffers.indices.push(at(corner), at(corner + second), at(corner + third));
  }
}

function toGeometry({ positions, normals, uvs, indices }: Buffers) {
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new Float32BufferAttribute(normals, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  return geometry;
}
