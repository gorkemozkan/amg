import type { ReactNode } from "react";
import { type Moment, Moving, Spinning } from "../close-up/motion";
import type { Vec3 } from "../core/primitives";
import { useAssembly } from "../core/scene-context";
import {
  type Corner,
  carrierPoint,
  steerAngle,
  wheelCentre,
  wheelTravel,
} from "./road";

type WheelCornerProps = {
  corner: Corner;
  /** Turns with the wheel. */
  isRolling?: boolean;
  /** Metres it comes off sideways when everything is taken apart. */
  pull?: number;
  children: ReactNode;
};

/**
 * Carries its children with one wheel over bumps and through bends. They are
 * drawn around the wheel's centre with +x pointing away from the car.
 */
export function WheelCorner({
  corner,
  isRolling = false,
  pull = 0,
  children,
}: WheelCornerProps) {
  const { steer, roughness, explode } = useAssembly("chassis");
  const [x, y, z] = wheelCentre(corner);
  return (
    <Moving
      pose={(group, { angle }) => {
        group.position.set(
          x + corner.side * pull * explode,
          y + wheelTravel(angle, corner, roughness),
          z,
        );
        group.rotation.y = steerAngle(corner, steer);
      }}
    >
      <group scale={[corner.side, 1, 1]}>
        {isRolling ? (
          <Spinning ratio={1} axis="x">
            {children}
          </Spinning>
        ) : (
          children
        )}
      </group>
    </Moving>
  );
}

/** Follows a point of the wheel carrier, given for the left side at rest. */
export function useCarrierPoint(corner: Corner) {
  const { steer, roughness } = useAssembly("chassis");
  return (point: Vec3) =>
    ({ angle }: Moment) =>
      carrierPoint(corner, point, wheelTravel(angle, corner, roughness), steer);
}

/** A point of the body, given for the left side. */
export function bodyPoint({ side }: Corner, [x, y, z]: Vec3): () => Vec3 {
  const point: Vec3 = [side * x, y, z];
  return () => point;
}
