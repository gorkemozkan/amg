import type { Vec3 } from "../core/primitives";
import { createLoop } from "./loop-path";

/**
 * Where things sit in the engine. The origin is the middle of the crankshaft
 * and directions match the car's: +x left, +y up, +z front.
 */
export const BORE_RADIUS = 0.041;
export const HEAD_FLOOR_Y = 0.246;

export const CAM_X = 0.059;
export const CAM_Y = 0.335;
export const VALVE_X = 0.024;
export const valveOffsets = [-0.019, 0.019] as const;

/** The chain runs in this plane at the front of the engine. */
export const CHAIN_Z = 0.232;
const LINK_PITCH_GOAL = 0.0094;
export const CRANK_SPROCKET_RADIUS = 0.027;
/** Twice the crank sprocket, so the cams turn at half its speed. */
export const CAM_SPROCKET_RADIUS = CRANK_SPROCKET_RADIUS * 2;

export const chainLoop = createLoop([
  { x: 0, y: 0, radius: CRANK_SPROCKET_RADIUS },
  { x: -CAM_X, y: CAM_Y, radius: CAM_SPROCKET_RADIUS },
  { x: CAM_X, y: CAM_Y, radius: CAM_SPROCKET_RADIUS },
]);
/** The chain rises here, on the side the tensioner pushes against. */
export const slackSpan = chainLoop.spans[0];
export const tightSpan = chainLoop.spans[2];
export const linkCount = Math.round(chainLoop.length / LINK_PITCH_GOAL);

/** The ribbed belt that drives the compressor and the water pump. */
export const BELT_Z = 0.3;
export const crankPulley = { x: 0, y: 0, radius: 0.07 };
export const waterPumpPulley = { x: -0.09, y: 0.12, radius: 0.052 };
export const compressorPulley = { x: 0.25, y: 0.09, radius: 0.038 };
export const beltLoop = createLoop([
  crankPulley,
  waterPumpPulley,
  compressorPulley,
]);
export const COMPRESSOR_RATIO = crankPulley.radius / compressorPulley.radius;

/** Air duct from behind the grille to the filter box. */
export const snorkel: Vec3[] = [
  [-0.36, 0.25, 0.68],
  [-0.22, 0.27, 0.62],
  [-0.02, 0.31, 0.52],
  [0.16, 0.34, 0.42],
  [0.27, 0.355, 0.32],
  [0.3, 0.36, 0.24],
];

export const pressureHose: Vec3[] = [
  [0.27, 0.05, 0.14],
  [0.34, 0.03, 0.42],
  [0.33, -0.01, 0.7],
  [0.28, -0.02, 0.84],
];

export const throttleHose: Vec3[] = [
  [-0.28, -0.02, 0.84],
  [-0.2, 0, 0.62],
  [0.12, -0.03, 0.46],
  [0.36, 0.12, 0.26],
  [0.37, 0.22, -0.1],
  [0.3, 0.24, -0.27],
  [0.22, 0.24, -0.28],
];

export function intakeRunner(z: number): Vec3[] {
  return [
    [0.2, 0.24, z],
    [0.155, 0.262, z],
    [0.11, 0.282, z],
  ];
}

export const exhaustCollector: Vec3 = [-0.24, 0.09, -0.12];
export function exhaustRunner(z: number): Vec3[] {
  return [
    [-0.12, 0.285, z],
    [-0.19, 0.28, z],
    [-0.23, 0.2, z * 0.6 - 0.05],
    exhaustCollector,
  ];
}
