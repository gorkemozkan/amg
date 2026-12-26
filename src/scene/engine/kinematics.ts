/**
 * How the engine's parts move. Everything follows from one crank angle in
 * radians: 0 is cylinder 1 at the top, about to ignite. Lengths are metres.
 */
export const CRANK_THROW = 0.038;
export const ROD_LENGTH = 0.15;
export const VALVE_LIFT = 0.008;

/** A four-stroke cycle takes two crank turns. */
const CYCLE = Math.PI * 4;

/** Cylinders along the crankshaft, number 1 at the front. Fires 1-3-4-2. */
export const cylinders = [
  { number: 1, z: 0.135, firesAt: 0 },
  { number: 2, z: 0.045, firesAt: Math.PI * 3 },
  { number: 3, z: -0.045, firesAt: Math.PI },
  { number: 4, z: -0.135, firesAt: Math.PI * 2 },
] as const;

/** Offset of the crank pin from the crank axis. */
export function crankPin(crankAngle: number, firesAt: number) {
  const angle = crankAngle - firesAt;
  return {
    x: Math.sin(angle) * CRANK_THROW,
    y: Math.cos(angle) * CRANK_THROW,
  };
}

/** Height of the piston's wrist pin above the crank axis. */
export function pistonHeight(crankAngle: number, firesAt: number): number {
  const { x, y } = crankPin(crankAngle, firesAt);
  return y + Math.sqrt(ROD_LENGTH ** 2 - x ** 2);
}

export function rodTilt(crankAngle: number, firesAt: number): number {
  return Math.asin(crankPin(crankAngle, firesAt).x / ROD_LENGTH);
}

const strokes = ["power", "exhaust", "intake", "compression"] as const;
export type Stroke = (typeof strokes)[number];

/** Which stroke a cylinder is in, and how far through it from 0 to 1. */
export function strokeAt(crankAngle: number, firesAt: number) {
  const position = wrap(crankAngle - firesAt, CYCLE) / Math.PI;
  const index = Math.min(Math.floor(position), strokes.length - 1);
  return { stroke: strokes[index], progress: position - index };
}

export type ValveKind = "intake" | "exhaust";

/** Crank angle after ignition at which a valve is fully open. */
const OPEN_BESIDE_TOP = (110 * Math.PI) / 180;
export const valvePeaks: Record<ValveKind, number> = {
  intake: Math.PI * 2 + OPEN_BESIDE_TOP,
  exhaust: Math.PI * 2 - OPEN_BESIDE_TOP,
};
const VALVE_DURATION = (240 * Math.PI) / 180;

/** Lift from 0 to 1 for a crank angle measured from the valve's peak. */
export function liftAround(angleFromPeak: number): number {
  const angle = wrap(angleFromPeak + CYCLE / 2, CYCLE) - CYCLE / 2;
  if (Math.abs(angle) >= VALVE_DURATION / 2) return 0;
  return Math.cos((angle * Math.PI) / VALVE_DURATION) ** 2;
}

export function valveLift(
  crankAngle: number,
  firesAt: number,
  kind: ValveKind,
): number {
  return liftAround(crankAngle - firesAt - valvePeaks[kind]);
}

/** Crank turns after a cold start at which oil pressure arrives. */
export const oilArrival = {
  pump: 0,
  filter: 1,
  gallery: 2,
  bearings: 2.6,
  tensioner: 4,
  head: 4,
  adjusters: 5,
  camshafts: 5.6,
  drain: 6.6,
} as const;

/** Oil pressure from 0 to 1 at a place, building up over one turn. */
export function oilPressure(
  turnsSinceStart: number,
  place: keyof typeof oilArrival,
): number {
  return Math.min(Math.max(turnsSinceStart - oilArrival[place], 0), 1);
}

export function wrap(value: number, length: number): number {
  return ((value % length) + length) % length;
}
