import type { Vec3 } from "../core/primitives";

/**
 * Approximate positions in metres. The car's origin is on the ground, midway
 * between the axles.
 */
export const AXLE_Z = 1.38;
export const WHEEL_X = 0.765;
export const WHEEL_Y = 0.317;

/** Engine models use the middle of the crankshaft as their origin. */
export const engineOrigin: Vec3 = [0, 0.36, 1.2];
