import { ExtrudeGeometry, LatheGeometry, Path, Shape, Vector2 } from "three";

export const RIM_RADIUS = 0.2185;
const FACE_RADIUS = 0.212;
const PAIRS = 6;

/** Distance of a spoke from the middle of its pair, and half its width. */
const spokeOffset = (radius: number) => 0.009 + radius * 0.085;
const spokeHalf = (radius: number) => 0.0095 + radius * 0.022;

const polar = (radius: number, angle: number) =>
  new Vector2(Math.cos(angle) * radius, Math.sin(angle) * radius);

const between = (from: number, to: number, steps: number) =>
  Array.from({ length: steps + 1 }, (_, i) => from + ((to - from) * i) / steps);

/** A closed path from one edge out, along the rim, and back on the other. */
function opening(
  middle: number,
  inner: number,
  outer: number,
  halfAngle: (radius: number) => number,
): Path {
  const radii = between(inner, outer, 10);
  const rim = between(-halfAngle(outer), halfAngle(outer), 10);
  return new Path([
    ...radii.map((radius) => polar(radius, middle - halfAngle(radius))),
    ...rim.map((angle) => polar(outer + 0.003, middle + angle)),
    ...radii
      .reverse()
      .map((radius) => polar(radius, middle + halfAngle(radius))),
  ]);
}

/** The AMG wheel's face: six pairs of spokes. It faces +z. */
export function createWheelFace(): ExtrudeGeometry {
  const face = new Shape().absarc(0, 0, FACE_RADIUS, 0, Math.PI * 2);
  for (let pair = 0; pair < PAIRS; pair++) {
    const middle = Math.PI / 2 + (pair * Math.PI * 2) / PAIRS;
    const slit = (radius: number) =>
      Math.asin((spokeOffset(radius) - spokeHalf(radius)) / radius);
    const gap = (radius: number) =>
      Math.PI / PAIRS -
      Math.asin((spokeOffset(radius) + spokeHalf(radius)) / radius);
    face.holes.push(opening(middle, 0.1, 0.193, slit));
    face.holes.push(opening(middle + Math.PI / PAIRS, 0.072, 0.195, gap));
  }
  return new ExtrudeGeometry(face, {
    depth: 0.018,
    bevelSize: 0.003,
    bevelThickness: 0.004,
    bevelSegments: 2,
    curveSegments: 64,
  });
}

/** Turned shapes as [radius, x] pairs; x points away from the car. */
const turned = (profile: [radius: number, x: number][]) =>
  new LatheGeometry(
    profile.map(([radius, x]) => new Vector2(radius, x)),
    72,
  );

export function createRim(): LatheGeometry {
  return turned([
    [0.207, 0.098],
    [0.2135, 0.106],
    [0.2195, 0.106],
    [0.2205, 0.1],
    [0.212, 0.092],
    [0.2, 0.07],
    [0.192, 0.02],
    [0.198, -0.08],
    [0.2195, -0.1],
  ]);
}

export function createTire(radius: number, width: number): LatheGeometry {
  const half = width / 2;
  return turned([
    [RIM_RADIUS - 0.003, half - 0.018],
    [RIM_RADIUS + 0.012, half - 0.003],
    [RIM_RADIUS + 0.04, half + 0.003],
    [radius - 0.03, half - 0.001],
    [radius - 0.01, half - 0.011],
    [radius - 0.002, half - 0.026],
    [radius, half - 0.045],
    [radius, -half + 0.045],
    [radius - 0.002, -half + 0.026],
    [radius - 0.03, -half + 0.001],
    [RIM_RADIUS, -half + 0.012],
  ]);
}
