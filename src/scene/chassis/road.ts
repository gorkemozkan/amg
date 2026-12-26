import type { Vec3 } from "../core/primitives";
import { AXLE_Z, WHEEL_X, WHEEL_Y } from "../models/layout";

/** One wheel; `side` is 1 on the car's left and -1 on its right. */
export type Corner = { axle: "front" | "rear"; side: 1 | -1 };

export const corners: readonly Corner[] = [
  { axle: "front", side: 1 },
  { axle: "front", side: -1 },
  { axle: "rear", side: 1 },
  { axle: "rear", side: -1 },
];

/** Furthest a wheel moves up or down, in metres. */
const MAX_TRAVEL = 0.04;
const MAX_STEER = (28 * Math.PI) / 180;

/** Lengths of two waves in the road; together they never quite repeat. */
const waves = [
  { length: 1.9, share: 0.65, sidePhase: 0.8 },
  { length: 0.83, share: 0.35, sidePhase: 1.7 },
];

/** How far a wheel is pushed up. The rear follows the front's track. */
export function wheelTravel(
  wheelAngle: number,
  { axle, side }: Corner,
  roughness: number,
): number {
  const behind = axle === "rear" ? AXLE_Z * 2 : 0;
  const distance = wheelAngle * WHEEL_Y - behind;
  const height = waves.reduce(
    (sum, { length, share, sidePhase }) =>
      sum +
      share *
        Math.sin((distance / length) * Math.PI * 2 + sidePhase * (1 + side)),
    0,
  );
  return height * roughness * MAX_TRAVEL;
}

/** Only the front wheels steer; positive turns them to the left. */
export function steerAngle({ axle }: Corner, steer: number): number {
  return axle === "front" ? steer * MAX_STEER : 0;
}

export function wheelCentre({ axle, side }: Corner): Vec3 {
  return [side * WHEEL_X, WHEEL_Y, axle === "front" ? AXLE_Z : -AXLE_Z];
}

/**
 * Where a point of the wheel carrier ends up. The point is given for the left
 * side of the car, with the wheel straight and at rest.
 */
export function carrierPoint(
  corner: Corner,
  [x, y, z]: Vec3,
  travel: number,
  steer: number,
): Vec3 {
  const [centreX, , centreZ] = wheelCentre(corner);
  const angle = steerAngle(corner, steer);
  const [offsetX, offsetZ] = [corner.side * x - centreX, z - centreZ];
  return [
    centreX + offsetX * Math.cos(angle) + offsetZ * Math.sin(angle),
    y + travel,
    centreZ - offsetX * Math.sin(angle) + offsetZ * Math.cos(angle),
  ];
}
