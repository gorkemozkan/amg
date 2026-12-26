import type { Vec3 } from "../core/primitives";

/** The hot gas runs from front to back, in the car's coordinates. */
export const catalystFrom: Vec3 = [-0.24, 0.43, 1.07];
export const catalystTo: Vec3 = [-0.24, 0.29, 0.86];

export const frontPipe: Vec3[] = [
  catalystTo,
  [-0.22, 0.22, 0.7],
  [-0.2, 0.2, 0.3],
  [-0.2, 0.2, -0.75],
];
export const rearPipe: Vec3[] = [
  [-0.2, 0.2, -0.75],
  [-0.21, 0.21, -1.1],
  [-0.24, 0.24, -1.5],
  [-0.22, 0.29, -1.82],
];
/** Back and forth through the chambers of the muffler. */
export const throughMuffler: Vec3[] = [
  [-0.22, 0.29, -1.82],
  [-0.2, 0.32, -1.89],
  [0.24, 0.32, -1.89],
  [0.3, 0.29, -1.93],
  [0.24, 0.265, -1.95],
  [-0.14, 0.265, -1.95],
  [-0.2, 0.3, -1.99],
  [-0.12, 0.32, -2.02],
  [0.28, 0.32, -2.02],
];
export const tailPipe: Vec3[] = [
  [0.28, 0.32, -2.02],
  [0.36, 0.3, -2.08],
  [0.5, 0.27, -2.18],
  [0.6, 0.256, -2.26],
];

export const resonator = { z: -0.45, length: 0.42, radius: 0.065 };
