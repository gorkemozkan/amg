import { extend, type ThreeElement } from "@react-three/fiber";
import { type ReactNode, useMemo } from "react";
import {
  BufferGeometry,
  CatmullRomCurve3,
  Float32BufferAttribute,
  Quaternion,
  Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { PartMaterial } from "./part-group";
import type { ToneName } from "./tones";

extend({ RoundedBoxGeometry });

declare module "@react-three/fiber" {
  interface ThreeElements {
    roundedBoxGeometry: ThreeElement<typeof RoundedBoxGeometry>;
  }
}

/** Metres. x points to the car's left, y up, z to the front. */
export type Vec3 = [x: number, y: number, z: number];
export type Axis = "x" | "y" | "z";

type Toned = { tone: ToneName };

const axisRotations: Record<Axis, Vec3> = {
  x: [0, 0, Math.PI / 2],
  y: [0, 0, 0],
  z: [Math.PI / 2, 0, 0],
};

type BoxProps = Toned & {
  at: Vec3;
  size: Vec3;
  rotation?: Vec3;
  radius?: number;
};

export function Box({ at, size, rotation, radius, tone }: BoxProps) {
  const cornerRadius = radius ?? Math.min(...size) * 0.18;
  return (
    <mesh position={at} rotation={rotation}>
      <roundedBoxGeometry args={[...size, 2, cornerRadius]} />
      <PartMaterial tone={tone} />
    </mesh>
  );
}

type CylinderProps = Toned & {
  at: Vec3;
  /** Pass two radii for a cone: positive end first. */
  radius: number | [number, number];
  length: number;
  axis?: Axis;
  open?: boolean;
};

export function Cylinder({
  at,
  radius,
  length,
  axis = "y",
  open = false,
  tone,
}: CylinderProps) {
  const [top, bottom] = Array.isArray(radius) ? radius : [radius, radius];
  return (
    <mesh position={at} rotation={axisRotations[axis]}>
      <cylinderGeometry args={[top, bottom, length, 32, 1, open]} />
      <PartMaterial tone={tone} />
    </mesh>
  );
}

type RodProps = Toned & { from: Vec3; to: Vec3; radius: number };

const UP = new Vector3(0, 1, 0);

/** A cylinder between two points. */
export function Rod({ from, to, radius, tone }: RodProps) {
  const start = new Vector3(...from);
  const direction = new Vector3(...to).sub(start);
  const length = direction.length();
  const middle = start.addScaledVector(direction, 0.5);
  const rotation = new Quaternion().setFromUnitVectors(
    UP,
    direction.normalize(),
  );
  return (
    <mesh position={middle} quaternion={rotation}>
      <cylinderGeometry args={[radius, radius, length, 16]} />
      <PartMaterial tone={tone} />
    </mesh>
  );
}

type TubeProps = Toned & {
  points: readonly Vec3[];
  radius: number;
  closed?: boolean;
  /** 0 keeps corners tight, 0.5 is a loose curve. */
  tension?: number;
};

export function Tube({
  points,
  radius,
  closed = false,
  tension = 0.4,
  tone,
}: TubeProps) {
  const curve = useMemo(
    () =>
      new CatmullRomCurve3(
        points.map((point) => new Vector3(...point)),
        closed,
        "catmullrom",
        tension,
      ),
    [points, closed, tension],
  );
  return (
    <mesh>
      <tubeGeometry args={[curve, points.length * 12, radius, 12, closed]} />
      <PartMaterial tone={tone} />
    </mesh>
  );
}

type RingProps = Toned & {
  at: Vec3;
  radius: number;
  thickness: number;
  axis?: Axis;
};

export function Ring({ at, radius, thickness, axis = "z", tone }: RingProps) {
  const rotation: Record<Axis, Vec3> = {
    x: [0, Math.PI / 2, 0],
    y: [Math.PI / 2, 0, 0],
    z: [0, 0, 0],
  };
  return (
    <mesh position={at} rotation={rotation[axis]}>
      <torusGeometry args={[radius, thickness, 12, 48]} />
      <PartMaterial tone={tone} />
    </mesh>
  );
}

type CoilProps = Toned & {
  from: Vec3;
  to: Vec3;
  radius: number;
  turns: number;
  wire: number;
};

/** A spring wound around the line between two points. */
export function Coil({ from, to, radius, turns, wire, tone }: CoilProps) {
  // The points arrive as new arrays on every render, so compare the numbers.
  const [x1, y1, z1] = from;
  const [x2, y2, z2] = to;
  const curve = useMemo(() => {
    const steps = turns * 10;
    const points = Array.from({ length: steps + 1 }, (_, index) => {
      const angle = (index / 10) * Math.PI * 2;
      return new Vector3(x1, y1, z1)
        .lerp(new Vector3(x2, y2, z2), index / steps)
        .add(
          new Vector3(Math.cos(angle), 0, Math.sin(angle)).setLength(radius),
        );
    });
    return new CatmullRomCurve3(points);
  }, [x1, y1, z1, x2, y2, z2, radius, turns]);
  return (
    <mesh>
      <tubeGeometry args={[curve, turns * 24, wire, 8]} />
      <PartMaterial tone={tone} />
    </mesh>
  );
}

type SurfaceProps = Toned & {
  /** Maps u and v, both from 0 to 1, to a point. Keep it stable. */
  shape: (u: number, v: number) => Vec3;
  segments: [u: number, v: number];
};

export function Surface({ shape, segments, tone }: SurfaceProps) {
  const [uCount, vCount] = segments;
  const geometry = useMemo(
    () => createSurface(shape, uCount, vCount),
    [shape, uCount, vCount],
  );
  return (
    <mesh geometry={geometry}>
      <PartMaterial tone={tone} />
    </mesh>
  );
}

function createSurface(
  shape: SurfaceProps["shape"],
  uCount: number,
  vCount: number,
) {
  const positions: number[] = [];
  const indices: number[] = [];
  for (let i = 0; i <= uCount; i++) {
    for (let j = 0; j <= vCount; j++) {
      positions.push(...shape(i / uCount, j / vCount));
      if (i === uCount || j === vCount) continue;
      const corner = i * (vCount + 1) + j;
      const next = corner + vCount + 1;
      indices.push(corner, next, corner + 1, corner + 1, next, next + 1);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

/** Draws its children on the left and mirrored on the right. */
export function BothSides({ children }: { children: ReactNode }) {
  return (
    <>
      <group>{children}</group>
      <group scale={[-1, 1, 1]}>{children}</group>
    </>
  );
}
