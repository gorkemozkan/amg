import {
  BoxGeometry,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
} from "three";
import { describe, expect, it } from "vitest";
import { bakeMeshes } from "./bake";
import type { ToneName } from "./tones";

function material(tone?: ToneName) {
  const result = new MeshBasicMaterial();
  if (tone) result.userData = { tone };
  return result;
}
const box = () => new BoxGeometry(1, 1, 1);

/** Positive when the triangles face outwards. */
function volume(root: Group) {
  const [{ geometry }] = bakeMeshes(root) ?? [];
  const { position } = geometry.attributes;
  const corners = Array.from(geometry.index?.array ?? []);
  let sum = 0;
  for (let i = 0; i < corners.length; i += 3) {
    const [a, b, c] = corners
      .slice(i, i + 3)
      .map((at) => [position.getX(at), position.getY(at), position.getZ(at)]);
    sum +=
      a[0] * (b[1] * c[2] - b[2] * c[1]) -
      a[1] * (b[0] * c[2] - b[2] * c[0]) +
      a[2] * (b[0] * c[1] - b[1] * c[0]);
  }
  return sum / 6;
}

describe("bakeMeshes", () => {
  it("joins meshes of the same tone and keeps their place", () => {
    const root = new Group();
    root.position.set(5, 0, 0);
    const inner = new Group();
    inner.position.set(0, 2, 0);
    inner.add(new Mesh(box(), material("steel")));
    root.add(inner, new Mesh(box(), material("steel")));
    root.add(new Mesh(box(), material("chrome")));

    const baked = bakeMeshes(root);
    expect(baked?.map(({ tone }) => tone)).toEqual(["steel", "chrome"]);
    const steel = baked?.[0].geometry;
    steel?.computeBoundingBox();
    expect(steel?.boundingBox?.min.toArray()).toEqual([-0.5, -0.5, -0.5]);
    expect(steel?.boundingBox?.max.toArray()).toEqual([0.5, 2.5, 0.5]);
  });

  it("keeps mirrored shapes facing outwards", () => {
    const root = new Group();
    const mirrored = new Mesh(box(), material("steel"));
    mirrored.scale.x = -1;
    root.add(mirrored);
    expect(volume(root)).toBeCloseTo(1);
  });

  it("copies every instance", () => {
    const root = new Group();
    const links = new InstancedMesh(box(), material("brass"), 3);
    for (let i = 0; i < 3; i++) {
      links.setMatrixAt(i, new Matrix4().makeTranslation(i * 2, 0, 0));
    }
    root.add(links);
    expect(volume(root)).toBeCloseTo(3);
  });

  it("leaves parts with other materials alone", () => {
    const root = new Group();
    root.add(new Mesh(box(), material()));
    expect(bakeMeshes(root)).toBeNull();
  });
});
