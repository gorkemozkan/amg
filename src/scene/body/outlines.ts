import { CatmullRomCurve3, Vector3 } from "three";
import type { Vec3 } from "../core/primitives";
import { AXLE_Z } from "../models/layout";
import { ARCH, cornerDegrees } from "./skin";
import type { Field } from "./skin-mesh";

export type Flat = readonly [across: number, up: number];
export type FlatOutline = readonly Flat[];

/** Rounds a coarse outline into a smooth closed one. */
export function rounded(points: FlatOutline, tension = 0.5): FlatOutline {
  const line = new CatmullRomCurve3(
    points.map(([a, b]) => new Vector3(a, b, 0)),
    true,
    "catmullrom",
    tension,
  );
  return line.getPoints(points.length * 6).map(({ x, y }) => [x, y] as const);
}

/** Far enough from an outline that the exact distance no longer matters. */
const FAR = 0.05;

function distanceTo(outline: FlatOutline) {
  const across = outline.map(([a]) => a);
  const up = outline.map(([, b]) => b);
  const [left, right] = [Math.min(...across), Math.max(...across)];
  const [low, high] = [Math.min(...up), Math.max(...up)];

  return (a: number, b: number): number => {
    const isFar =
      a < left - FAR || a > right + FAR || b < low - FAR || b > high + FAR;
    if (isFar) return FAR;
    let nearest = Number.POSITIVE_INFINITY;
    let isInside = false;
    for (let i = 0, j = outline.length - 1; i < outline.length; j = i++) {
      const [ax, ay] = outline[j];
      const [bx, by] = outline[i];
      const [dx, dy] = [bx - ax, by - ay];
      const along = ((a - ax) * dx + (b - ay) * dy) / (dx * dx + dy * dy || 1);
      const share = Math.min(Math.max(along, 0), 1);
      nearest = Math.min(
        nearest,
        Math.hypot(a - ax - dx * share, b - ay - dy * share),
      );
      if (ay > b !== by > b && a < ax + ((b - ay) / dy) * dx) {
        isInside = !isInside;
      }
    }
    return isInside ? -nearest : nearest;
  };
}

/** Outlines are drawn in one view of the car: [z, y], [x, y] or [x, z]. */
export function seenFromSide(outline: FlatOutline): Field {
  const distance = distanceTo(outline);
  return ([x, y, z]) => (x > 0.45 ? distance(z, y) : FAR);
}
export function seenFromFront(outline: FlatOutline): Field {
  const distance = distanceTo(outline);
  return ([x, y, z]) => (z > 1.75 ? distance(x, y) : FAR);
}
export function seenFromRear(outline: FlatOutline): Field {
  const distance = distanceTo(outline);
  return ([x, y, z]) => (z < -1.95 ? distance(x, y) : FAR);
}
export function seenFromAbove(outline: FlatOutline): Field {
  const distance = distanceTo(outline);
  return ([x, y, z]) => (y > 0.86 ? distance(x, z) : FAR);
}

/** Close to metres per degree at a corner, so distances stay even. */
const PER_DEGREE = 0.01;

/** Outlines of [degrees around the corner, y]. */
export function aroundCorner(
  end: "front" | "rear",
  outline: FlatOutline,
): Field {
  const distance = distanceTo(outline.map(([d, y]) => [d * PER_DEGREE, y]));
  return ([x, y, z]: Vec3) =>
    (end === "front" ? z > 1.45 : z < -1.75)
      ? distance(cornerDegrees(end, x, z) * PER_DEGREE, y)
      : FAR;
}

export const wheelArches: Field = ([x, y, z]) => {
  if (x < 0.5) return FAR;
  const fromAxle = Math.min(Math.abs(z - AXLE_Z), Math.abs(z + AXLE_Z));
  // Straight down from the middle of the wheel, round above it.
  return Math.hypot(fromAxle, Math.max(y - ARCH.y, 0)) - ARCH.radius;
};

// Outlines that cross the centre line run past it, so the rounding stays straight there.

export const grille = rounded(
  [
    [-0.1, 0.767],
    [0.2, 0.766],
    [0.36, 0.758],
    [0.402, 0.748],
    [0.408, 0.728],
    [0.375, 0.64],
    [0.345, 0.572],
    [0.315, 0.555],
    [0.15, 0.536],
    [0, 0.522],
    [-0.1, 0.53],
  ],
  0.3,
);

export const lowerIntake = rounded(
  [
    [-0.1, 0.4],
    [0.2, 0.4],
    [0.33, 0.397],
    [0.375, 0.382],
    [0.42, 0.335],
    [0.45, 0.298],
    [0.43, 0.284],
    [0.25, 0.274],
    [-0.1, 0.268],
  ],
  0.35,
);

export const sideIntake = rounded(
  [
    [26, 0.362],
    [31, 0.392],
    [44, 0.4],
    [57, 0.392],
    [64, 0.366],
    [67, 0.318],
    [66, 0.29],
    [55, 0.278],
    [42, 0.284],
    [32, 0.31],
  ],
  0.3,
);

export const headlight = rounded(
  [
    [16.5, 0.56],
    [20, 0.624],
    [26, 0.681],
    [36, 0.72],
    [48, 0.74],
    [62, 0.748],
    [73, 0.742],
    [72, 0.7],
    [66, 0.634],
    [57, 0.58],
    [46, 0.552],
    [32, 0.545],
    [22, 0.548],
  ],
  0.25,
);

/** Everything in front of the bonnet, the lamps and the front wings. */
export const frontBumper: FlatOutline = [
  [-80, 0],
  [-80, 0.773],
  [8, 0.773],
  [15, 0.755],
  [21, 0.69],
  [45, 0.66],
  [66, 0.7],
  [72, 0.733],
  [76, 0.66],
  [80.5, 0.59],
  [100, 0.5],
  [100, 0],
];

export const tailLight = rounded(
  [
    [35, 0.912],
    [43, 0.92],
    [51, 0.908],
    [59, 0.853],
    [57, 0.8],
    [52, 0.735],
    [46, 0.69],
    [37, 0.66],
    [27, 0.646],
    [21, 0.648],
    [26, 0.73],
    [31, 0.83],
  ],
  0.4,
);

export const diffuser: FlatOutline = [
  [-0.1, 0.34],
  [0.4, 0.336],
  [0.66, 0.32],
  [0.72, 0.3],
  [0.75, 0.262],
  [0.75, 0.1],
  [-0.1, 0.1],
];

export const sideWindows = rounded(
  [
    [0.735, 0.884],
    [0.58, 1.0],
    [0.4, 1.119],
    [0.25, 1.206],
    [0.1, 1.276],
    [-0.118, 1.338],
    [-0.3, 1.357],
    [-0.52, 1.364],
    [-0.8, 1.352],
    [-0.95, 1.322],
    [-1.08, 1.268],
    [-1.21, 1.18],
    [-1.3, 1.088],
    [-1.345, 1.024],
    [-1.31, 1.016],
    [-0.9, 1.002],
    [-0.318, 0.978],
    [0.1, 0.95],
    [0.45, 0.914],
  ],
  0.4,
);

export const roofGlass = rounded(
  [
    [-0.4, 0.985],
    [-0.1, 0.985],
    [0.15, 0.982],
    [0.35, 0.955],
    [0.55, 0.9],
    [0.68, 0.835],
    [0.66, 0.72],
    [0.61, 0.46],
    [0.57, 0.14],
    [0.556, -0.2],
    [0.552, -0.7],
    [0.545, -1.02],
    [0.565, -1.3],
    [0.605, -1.55],
    [0.64, -1.745],
    [0.58, -1.79],
    [0.35, -1.83],
    [-0.1, -1.85],
    [-0.4, -1.85],
  ],
  0.4,
);

/** Black panel under the wipers, between the windscreen and the bonnet. */
export const cowl: FlatOutline = [
  [-0.1, 1.045],
  [0.2, 1.038],
  [0.4, 1.005],
  [0.58, 0.945],
  [0.72, 0.862],
  [0.735, 0.82],
  [0.67, 0.8],
  [-0.1, 0.9],
];

export const frontRoofPanel = rounded(
  [
    [-0.1, -0.06],
    [0.4, -0.075],
    [0.47, -0.1],
    [0.475, -0.3],
    [0.475, -0.53],
    [0.4, -0.545],
    [-0.1, -0.545],
  ],
  0.2,
);
export const rearRoofPanel = rounded(
  [
    [-0.1, -0.56],
    [0.4, -0.56],
    [0.475, -0.575],
    [0.475, -0.8],
    [0.465, -1.02],
    [0.4, -1.045],
    [-0.1, -1.055],
  ],
  0.2,
);
