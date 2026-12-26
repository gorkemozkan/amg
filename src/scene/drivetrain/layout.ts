import type { ClutchId, GearSetId } from "./gearbox";

/** Along the gearbox, in the car's coordinates. */
export const SHAFT_Y = 0.35;
export const AXLE_Y = 0.33;

export const gearSetZ: Record<GearSetId, number> = {
  front: 0.7,
  middle: 0.58,
  rear: 0.46,
};

export const clutchZ: Record<ClutchId, number> = {
  B1: 0.785,
  K1: 0.743,
  K2: 0.64,
  B2: 0.522,
  K3: 0.41,
  B3: 0.36,
};

export const GEARBOX_END_Z = 0.19;
export const DIFFERENTIAL_NOSE_Z = -1.2;
