import { curve, smoothMax, smoothMin, smoothstep } from "../core/curve";
import type { Vec3 } from "../core/primitives";
import { AXLE_Z } from "../models/layout";

/**
 * The outer skin of the car: `skinDistance` is negative inside, zero on the
 * skin and positive outside. The curves follow side, front and rear
 * photos, scaled by its wheelbase. Only x >= 0 is described; the
 * right side mirrors the left.
 */

export const ARCH = { y: 0.325, radius: 0.342 };

/** Half of the width along the car. */
const halfWidth = curve([
  [-2.45, 0.8],
  [-2.1, 0.848],
  [-1.75, 0.873],
  [-1.38, 0.884],
  [-0.9, 0.877],
  [0, 0.872],
  [0.7, 0.872],
  [1.1, 0.877],
  [1.38, 0.884],
  [1.7, 0.872],
  [2, 0.845],
  [2.3, 0.79],
]);

/** The side below the crease: skirt, hollow above it, bulge. */
const lowerSide = curve([
  [0.12, -0.06],
  [0.17, -0.022],
  [0.2, -0.006],
  [0.255, -0.004],
  [0.275, -0.02],
  [0.3, -0.03],
  [0.38, -0.034],
  [0.5, -0.024],
  [0.62, -0.009],
  [0.74, 0],
]);

/** The crease that rises from the front wing to the tail light. */
const creaseY = curve([
  [-2.3, 0.885],
  [-1.6, 0.865],
  [-0.9, 0.83],
  [0, 0.785],
  [0.7, 0.742],
  [1.1, 0.715],
  [2, 0.69],
]);
const aroundCrease = curve([
  [-0.16, 0],
  [-0.08, -0.003],
  [-0.01, 0],
  [0.05, -0.012],
  [0.12, -0.038],
  [0.2, -0.075],
  [0.3, -0.13],
]);

function sideX(y: number, z: number): number {
  const fromAxle = Math.min(Math.abs(z - AXLE_Z), Math.abs(z + AXLE_Z));
  const fromArch = Math.hypot(fromAxle, Math.max(y - ARCH.y, 0));
  const flare = 0.014 * (1 - smoothstep(ARCH.radius, 0.5, fromArch));
  // Shallower next to the wheels, where the arches bulge.
  const depth = 0.4 + 0.6 * smoothstep(ARCH.radius, 0.6, fromAxle);
  return (
    halfWidth(z) + lowerSide(y) * depth + aroundCrease(y - creaseY(z)) + flare
  );
}

/** Bonnet and boot along the centre line. */
const deckMiddle = curve([
  [-2.5, 0.9],
  [-2.38, 1.045],
  [-2.3, 1.09],
  [-2.1, 1.112],
  [-1.8, 1.105],
  [0.9, 1.018],
  [1.0, 1.005],
  [1.2, 0.975],
  [1.44, 0.93],
  [1.7, 0.873],
  [1.9, 0.822],
  [2.02, 0.785],
  [2.1, 0.74],
  [2.25, 0.6],
]);
/** Height of the shoulder, measured 0.8 m from the centre line. */
const shoulder = curve([
  [-2.45, 0.86],
  [-2.2, 0.955],
  [-1.8, 0.995],
  [-1.34, 0.99],
  [-0.3, 0.952],
  [0.4, 0.895],
  [0.74, 0.855],
  [0.9, 0.838],
  [1.3, 0.782],
  [1.66, 0.722],
  [2, 0.64],
]);

function deckY(x: number, z: number): number {
  // The leading edge follows the round nose and the rounded tail.
  const along =
    z +
    noseBow(x) * smoothstep(1.2, 1.95, z) * 0.8 -
    tailBow(x) * smoothstep(-1.9, -2.25, z) * 0.8;
  const middle = deckMiddle(along);
  const drop = Math.max(middle - shoulder(z), 0) * (x / 0.8) ** 3.2;
  // Two soft ridges run from the grille corners to the windscreen pillars.
  const ridgeX = 0.4 + (2.05 - z) * 0.2;
  const ridge = 0.009 * smoothstep(ridgeX + 0.05, ridgeX - 0.02, x);
  return middle - drop + ridge * smoothstep(0.9, 1.2, z);
}

const noseZ = curve([
  [0.1, 2.06],
  [0.16, 2.14],
  [0.19, 2.198],
  [0.225, 2.2],
  [0.25, 2.172],
  [0.3, 2.168],
  [0.4, 2.182],
  [0.47, 2.188],
  [0.505, 2.18],
  [0.54, 2.155],
  [0.62, 2.13],
  [0.7, 2.1],
  [0.76, 2.066],
  [0.82, 2.0],
  [0.95, 1.8],
]);
const noseBow = curve([
  [0, 0],
  [0.2, 0.024],
  [0.35, 0.072],
  [0.5, 0.142],
  [0.6, 0.208],
  [0.7, 0.3],
  [0.78, 0.41],
  [0.86, 0.6],
  [1, 1],
]);

const tailZ = curve([
  [0.15, -2.26],
  [0.25, -2.33],
  [0.34, -2.385],
  [0.4, -2.405],
  [0.48, -2.41],
  [0.56, -2.392],
  [0.6, -2.35],
  [0.64, -2.336],
  [0.8, -2.325],
  [0.95, -2.318],
  [1.03, -2.33],
  [1.08, -2.34],
  [1.2, -2.3],
]);
const tailBow = curve([
  [0, 0],
  [0.3, 0.02],
  [0.5, 0.056],
  [0.6, 0.092],
  [0.7, 0.152],
  [0.8, 0.262],
  [0.86, 0.41],
  [1, 0.9],
]);

function tailEndZ(x: number, y: number): number {
  const inRecess =
    smoothstep(0.48, 0.44, x) *
    smoothstep(0.655, 0.69, y) *
    smoothstep(0.893, 0.88, y);
  return tailZ(y) + tailBow(x) + 0.02 * inRecess;
}

const underside = curve([
  [-2.45, 0.27],
  [-2.1, 0.24],
  [-1.72, 0.225],
  [-1.03, 0.18],
  [1.03, 0.175],
  [1.75, 0.165],
  [2.2, 0.165],
]);

/** Windscreen, roof and rear window along the centre line. */
const roofY = curve([
  // Below the bonnet and boot it only has to end inside the car.
  [-2.7, -1],
  [-2.05, 0.95],
  [-1.85, 1.072],
  [-1.6, 1.19],
  [-1.4, 1.276],
  [-1.2, 1.348],
  [-1, 1.402],
  [-0.75, 1.436],
  [-0.45, 1.447],
  [-0.2, 1.434],
  [0.02, 1.395],
  [0.25, 1.318],
  [0.5, 1.213],
  [0.8, 1.077],
  [1.02, 0.972],
  [1.4, 0.77],
  [2.1, -1],
]);
const cabinWidth = curve([
  [-2, 0.735],
  [-1.7, 0.77],
  [-1.3, 0.798],
  [-0.5, 0.806],
  [0.2, 0.8],
  [0.7, 0.785],
  [1.1, 0.75],
]);

function cabinDistance(x: number, y: number, z: number): number {
  const above = Math.max(y - 0.95, -0.1);
  const side = x - cabinWidth(z) + 0.34 * above + 0.42 * above ** 2;
  // Both windows are curved: their corners sit closer to the middle of the car.
  const bow =
    0.32 * smoothstep(-0.3, 0.8, z) - 0.16 * smoothstep(-0.9, -1.6, z);
  const roof = (y - roofY(z + bow * x * x) + 0.13 * x * x) * 0.9;
  // The body below carries on from here.
  return Math.max(smoothMax(side, roof, 0.06), 0.7 - y);
}

function bodyDistance(x: number, y: number, z: number): number {
  const sides = x - sideX(y, z);
  const front = z - noseZ(y) + noseBow(x);
  const rear = tailEndZ(x, y) - z;
  const ends = Math.max(front, rear) * 0.8;
  const around = smoothMax(sides, ends, 0.07);
  const covered = smoothMax(around, y - deckY(x, z), 0.045);
  return smoothMax(covered, underside(z) - y, 0.02);
}

export function skinDistance(x: number, y: number, z: number): number {
  const across = Math.abs(x);
  return smoothMin(
    bodyDistance(across, y, z),
    cabinDistance(across, y, z),
    0.03,
  );
}

/** Longest way from the middle of the car to its skin. */
const REACH = 2;
const SHORTEST_STEP = 0.01;
const TOLERANCE = 3e-5;

/** Where a ray from inside the car leaves through the skin. */
export function castToSkin(from: Vec3, direction: Vec3): Vec3 {
  const [dx, dy, dz] = direction;
  const length = Math.hypot(dx, dy, dz);
  const at = (distance: number): Vec3 => [
    from[0] + (dx / length) * distance,
    from[1] + (dy / length) * distance,
    from[2] + (dz / length) * distance,
  ];

  // Step outwards until the skin lies between the two ends.
  let [near, nearValue] = [0, skinDistance(...at(0))];
  let far = Math.max(-nearValue, SHORTEST_STEP);
  let farValue = skinDistance(...at(far));
  while (farValue < 0 && far < REACH) {
    [near, nearValue] = [far, farValue];
    far += Math.max(-farValue * 1.2, SHORTEST_STEP);
    farValue = skinDistance(...at(far));
  }

  // False position with halving, so neither end gets stuck.
  let point = at(near);
  for (let round = 0; round < 40; round++) {
    const middle = near + ((far - near) * nearValue) / (nearValue - farValue);
    point = at(middle);
    const value = skinDistance(...point);
    if (Math.abs(value) < TOLERANCE) break;
    if (value < 0) {
      [near, nearValue] = [middle, value];
      farValue /= 2;
    } else {
      [far, farValue] = [middle, value];
      nearValue /= 2;
    }
  }
  return point;
}

const NUDGE = 0.001;

export function skinNormal([x, y, z]: Vec3): Vec3 {
  const here = skinDistance(x, y, z);
  const normal = [
    // Straight ahead on the centre line, where the two halves meet.
    x === 0 ? 0 : skinDistance(x + NUDGE, y, z) - here,
    skinDistance(x, y + NUDGE, z) - here,
    skinDistance(x, y, z + NUDGE) - here,
  ];
  const length = Math.hypot(...normal);
  return [normal[0] / length, normal[1] / length, normal[2] / length];
}

/** Moves a point on the skin outwards, or inwards when negative. */
export function lifted(point: Vec3, lift: number): Vec3 {
  if (lift === 0) return point;
  const normal = skinNormal(point);
  return [
    point[0] + normal[0] * lift,
    point[1] + normal[1] * lift,
    point[2] + normal[2] * lift,
  ];
}

export const onSide = (z: number, y: number, lift = 0) =>
  lifted(castToSkin([0.3, y, z], [1, 0, 0]), lift);
export const onTop = (x: number, z: number, lift = 0) =>
  lifted(castToSkin([x, 0.55, z], [0, 1, 0]), lift);
export const onFront = (x: number, y: number, lift = 0) =>
  lifted(castToSkin([x, y, 1.3], [0, 0, 1]), lift);
export const onRear = (x: number, y: number, lift = 0) =>
  lifted(castToSkin([x, y, -1.3], [0, 0, -1]), lift);

/**
 * Lamps and vents wrap around the corners, so they are placed by the angle
 * around this axis: 0 degrees faces forward or back, 90 faces the side.
 */
const CORNER = { x: 0.3, frontZ: 1.5, rearZ: -1.65 };

export function onCorner(
  end: "front" | "rear",
  degrees: number,
  y: number,
  lift = 0,
): Vec3 {
  const angle = (degrees * Math.PI) / 180;
  const [z, sign] = end === "front" ? [CORNER.frontZ, 1] : [CORNER.rearZ, -1];
  const direction: Vec3 = [Math.sin(angle), 0, Math.cos(angle) * sign];
  return lifted(castToSkin([CORNER.x, y, z], direction), lift);
}

export function cornerDegrees(
  end: "front" | "rear",
  x: number,
  z: number,
): number {
  const ahead = end === "front" ? z - CORNER.frontZ : CORNER.rearZ - z;
  return (Math.atan2(x - CORNER.x, ahead) * 180) / Math.PI;
}
