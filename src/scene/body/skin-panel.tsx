import { useMemo } from "react";
import {
  BufferGeometry,
  CatmullRomCurve3,
  Float32BufferAttribute,
  Vector3,
} from "three";
import { PartMaterial } from "../core/part-group";
import type { Vec3 } from "../core/primitives";
import type { ToneName } from "../core/tones";
import type { FlatOutline } from "./outlines";
import { getPanel, type PanelName } from "./panels";
import { skinNormal } from "./skin";
import { toGeometry, toWalls } from "./skin-mesh";

type PanelProps = {
  name: PanelName;
  tone: ToneName;
  /** Metres below the skin. */
  depth?: number;
};

/** The left half of a panel cut out of the skin. */
export function SkinPanel({ name, tone, depth = 0 }: PanelProps) {
  const geometry = useMemo(
    () => toGeometry(getPanel(name), depth),
    [name, depth],
  );
  return (
    <mesh geometry={geometry}>
      <PartMaterial tone={tone} />
    </mesh>
  );
}

/** The walls around a panel that is sunk below the skin. */
export function SkinWalls({ name, tone, depth }: Required<PanelProps>) {
  const geometry = useMemo(() => toWalls(getPanel(name), depth), [name, depth]);
  return (
    <mesh geometry={geometry}>
      <PartMaterial tone={tone} />
    </mesh>
  );
}

/** Metres between two points of a line. */
const STEP = 0.02;

/** Points on the skin along a line drawn in one view of the car. */
export function trace(
  line: FlatOutline,
  onSkin: (a: number, b: number) => Vec3,
  { tension = 0.4, closed = false } = {},
): Vec3[] {
  const path = new CatmullRomCurve3(
    line.map(([a, b]) => new Vector3(a, b, 0)),
    closed,
    "catmullrom",
    tension,
  );
  const onPath = (count: number) =>
    path.getSpacedPoints(count).map(({ x, y }) => onSkin(x, y));
  // Lines around a corner are drawn in degrees, so measure on the skin.
  const rough = onPath(8);
  const length = rough.slice(1).reduce((sum, [x, y, z], index) => {
    const [fromX, fromY, fromZ] = rough[index];
    return sum + Math.hypot(x - fromX, y - fromY, z - fromZ);
  }, 0);
  return onPath(Math.max(Math.ceil(length / STEP), 8));
}

type SkinLineProps = {
  /** Points on the skin. Keep them stable between renders. */
  points: readonly Vec3[];
  width: number;
  lift?: number;
  tone: ToneName;
};

/** A flat strip lying on the skin: a gap between panels or a trim. */
export function SkinLine({
  points,
  width,
  lift = 0.0008,
  tone,
}: SkinLineProps) {
  const geometry = useMemo(
    () => createStrip(points, width, lift),
    [points, width, lift],
  );
  return (
    <mesh geometry={geometry}>
      <PartMaterial tone={tone} />
    </mesh>
  );
}

function createStrip(points: readonly Vec3[], width: number, lift: number) {
  const positions: number[] = [];
  const normals: number[] = [];
  const indices: number[] = [];
  const [ahead, normal, side] = [new Vector3(), new Vector3(), new Vector3()];

  points.forEach((point, index) => {
    const before = points[Math.max(index - 1, 0)];
    const after = points[Math.min(index + 1, points.length - 1)];
    ahead.set(...after).sub(side.set(...before));
    normal.set(...skinNormal(point));
    side.crossVectors(ahead, normal).setLength(width / 2);
    for (const sign of [-1, 1]) {
      positions.push(
        point[0] + side.x * sign + normal.x * lift,
        point[1] + side.y * sign + normal.y * lift,
        point[2] + side.z * sign + normal.z * lift,
      );
      normals.push(normal.x, normal.y, normal.z);
    }
    if (index === points.length - 1) return;
    const a = index * 2;
    indices.push(a, a + 1, a + 2, a + 2, a + 1, a + 3);
  });

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new Float32BufferAttribute(normals, 3));
  geometry.setIndex(indices);
  return geometry;
}
