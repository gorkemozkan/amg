import type { Vec3 } from "../core/primitives";
import type { Corner } from "./road";

/** Where the suspension is attached, given for the left side at rest. */
type AxleLinkage = {
  /** Arms from the subframe to the wheel carrier. */
  arms: { from: Vec3; to: Vec3 }[];
  shock: { bottom: Vec3; top: Vec3; radius: number; bodyLength: number };
  antiRollBar: { middle: Vec3[]; pivot: Vec3; end: Vec3; radius: number };
  /** Where the stabilizer link meets the wheel carrier. */
  linkTo: Vec3;
};

export const linkages: Record<Corner["axle"], AxleLinkage> = {
  front: {
    arms: [
      { from: [0.27, 0.23, 1.3], to: [0.655, 0.21, 1.385] },
      { from: [0.3, 0.24, 1.02], to: [0.655, 0.225, 1.35] },
    ],
    shock: {
      bottom: [0.625, 0.28, 1.38],
      top: [0.545, 0.83, 1.33],
      radius: 0.027,
      bodyLength: 0.33,
    },
    antiRollBar: {
      middle: [
        [0.46, 0.275, 1.55],
        [0.42, 0.27, 1.565],
        [0, 0.27, 1.57],
        [-0.42, 0.27, 1.565],
        [-0.46, 0.275, 1.55],
      ],
      pivot: [0.46, 0.275, 1.55],
      end: [0.585, 0.3, 1.43],
      radius: 0.012,
    },
    linkTo: [0.6, 0.5, 1.42],
  },
  rear: {
    arms: [
      { from: [0.24, 0.24, -1.28], to: [0.66, 0.22, -1.36] },
      { from: [0.24, 0.42, -1.3], to: [0.655, 0.43, -1.35] },
      { from: [0.26, 0.24, -1.52], to: [0.66, 0.25, -1.44] },
      { from: [0.32, 0.28, -1.0], to: [0.655, 0.27, -1.32] },
      { from: [0.28, 0.4, -1.12], to: [0.655, 0.41, -1.33] },
    ],
    shock: {
      bottom: [0.6, 0.25, -1.47],
      top: [0.54, 0.78, -1.52],
      radius: 0.024,
      bodyLength: 0.29,
    },
    antiRollBar: {
      middle: [
        [0.46, 0.365, -1.62],
        [0.4, 0.375, -1.64],
        [0, 0.38, -1.65],
        [-0.4, 0.375, -1.64],
        [-0.46, 0.365, -1.62],
      ],
      pivot: [0.46, 0.365, -1.62],
      end: [0.55, 0.34, -1.52],
      radius: 0.009,
    },
    linkTo: [0.61, 0.24, -1.46],
  },
};

export const rearSpring = {
  bottom: [0.46, 0.26, -1.36] as Vec3,
  top: [0.46, 0.52, -1.36] as Vec3,
  /** It stands halfway along the arm, so it moves less than the wheel. */
  travelShare: 0.6,
};

/** Tie rods end here on the wheel carrier. */
export const steeringArm: Vec3 = [0.655, 0.25, 1.49];
export const RACK_Y = 0.225;
export const RACK_Z = 1.5;
export const RACK_END_X = 0.36;
/** How far the rack slides at full lock. */
export const RACK_STROKE = 0.052;
