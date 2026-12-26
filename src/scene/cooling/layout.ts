import type { Vec3 } from "../core/primitives";

/** Hoses in the car's coordinates, each in the direction of the flow. */
export const upperHose: Vec3[] = [
  [0, 0.6, 1.5],
  [0.01, 0.57, 1.6],
  [0.16, 0.57, 1.82],
  [0.29, 0.62, 1.94],
];
export const lowerHose: Vec3[] = [
  [-0.29, 0.38, 1.94],
  [-0.25, 0.35, 1.82],
  [-0.2, 0.38, 1.64],
  [-0.09, 0.45, 1.5],
];
export const heaterSupply: Vec3[] = [
  [-0.06, 0.63, 1.0],
  [-0.12, 0.72, 0.86],
  [-0.12, 0.72, 0.6],
];
export const heaterReturn: Vec3[] = [
  [-0.07, 0.64, 0.6],
  [-0.09, 0.62, 0.84],
  [-0.13, 0.56, 1.1],
  [-0.13, 0.5, 1.36],
  [-0.1, 0.48, 1.44],
];
/** Carries steam and surplus from the radiator to the tank. */
export const ventHose: Vec3[] = [
  [-0.31, 0.69, 1.95],
  [-0.4, 0.75, 1.78],
  [-0.5, 0.76, 1.52],
];
export const refillHose: Vec3[] = [
  [-0.5, 0.65, 1.48],
  [-0.44, 0.52, 1.66],
  [-0.24, 0.355, 1.76],
];

export const pumpAt: Vec3 = [-0.09, 0.48, 1.46];
export const thermostatAt: Vec3 = [0, 0.6, 1.47];
export const radiatorAt: Vec3 = [0, 0.5, 1.97];
