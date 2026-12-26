import { useMemo, useRef } from "react";
import {
  CatmullRomCurve3,
  type InstancedMesh,
  type MeshBasicMaterial,
  Object3D,
  Vector3,
} from "three";
import type { Vec3 } from "../core/primitives";
import { type Moment, useMotionFrame } from "./motion";

/** Metres a drop travels per radian of the driving shaft. */
export const TRAVEL_PER_RADIAN = 0.022;

const drop = new Object3D();
const EVEN = [1, 1];

type FlowStreamProps = {
  /** Keep it stable between renders. */
  points: readonly Vec3[];
  color: string;
  size?: number;
  spacing?: number;
  /** Share of the path that is filled, from its start. */
  reach?: (moment: Moment) => number;
  /** How strong the flow is, from 0 to 1. */
  strength?: (moment: Moment) => number;
  /** Sizes repeated along the flow, to bunch the drops into pulses. */
  rhythm?: readonly number[];
};

/** Drops moving along a path. They show through the parts around them. */
export function FlowStream({
  points,
  color,
  size = 0.0055,
  spacing = 0.026,
  reach,
  strength,
  rhythm = EVEN,
}: FlowStreamProps) {
  const mesh = useRef<InstancedMesh>(null);
  const material = useRef<MeshBasicMaterial>(null);
  const { curve, length, count } = useMemo(() => {
    const curve = new CatmullRomCurve3(points.map((p) => new Vector3(...p)));
    const length = curve.getLength();
    // Whole repeats of the rhythm, so it carries on from end to start.
    const repeats = Math.max(Math.round(length / spacing / rhythm.length), 1);
    return { curve, length, count: repeats * rhythm.length };
  }, [points, spacing, rhythm]);

  useMotionFrame((moment) => {
    if (!mesh.current || !material.current) return;
    const travelled = (moment.angle * TRAVEL_PER_RADIAN) / length;
    const filled = reach?.(moment) ?? 1;
    material.current.opacity = 0.9 * (strength?.(moment) ?? 1);
    for (let index = 0; index < count; index++) {
      const share = (index / count + travelled) % 1;
      curve.getPointAt(share, drop.position);
      drop.scale.setScalar(
        share < filled ? size * rhythm[index % rhythm.length] : 0,
      );
      drop.updateMatrix();
      mesh.current.setMatrixAt(index, drop.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      key={count}
      ref={mesh}
      args={[undefined, undefined, count]}
      frustumCulled={false}
      renderOrder={10}
      raycast={() => null}
    >
      <sphereGeometry args={[1, 12, 8]} />
      <meshBasicMaterial
        ref={material}
        color={color}
        transparent
        depthTest={false}
        depthWrite={false}
        toneMapped={false}
      />
    </instancedMesh>
  );
}
