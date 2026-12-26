import type { ReactNode } from "react";
import { Quaternion, Vector3 } from "three";
import type { Vec3 } from "./primitives";

const UP = new Vector3(0, 1, 0);

/** Places its children on a line: local y runs from one point to the other. */
export function Along({
  from,
  to,
  children,
}: {
  from: Vec3;
  to: Vec3;
  children: ReactNode;
}) {
  const direction = new Vector3(...to).sub(new Vector3(...from)).normalize();
  const rotation = new Quaternion().setFromUnitVectors(UP, direction);
  return (
    <group position={from} quaternion={rotation}>
      {children}
    </group>
  );
}

/** Evenly spread points on a circle, for bolts and the like. */
export function circlePoints(count: number, radius: number, start = 0) {
  return Array.from({ length: count }, (_, index) => {
    const angle = start + (index / count) * Math.PI * 2;
    return [Math.cos(angle) * radius, Math.sin(angle) * radius] as const;
  });
}

/** Turns a shape drawn for the z axis so that it faces along x. */
export function FacingX({ x, children }: { x: number; children: ReactNode }) {
  return (
    <group position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
      {children}
    </group>
  );
}
