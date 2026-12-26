import type { Gear } from "../drivetrain/gearbox";
import type { AssemblyId, FluidPath } from "./assemblies";

type Shared = {
  isRunning: boolean;
  /** Turns per minute of the driving shaft or wheel, slowed down a lot. */
  rpm: number;
  /** 0 is assembled, 1 fully taken apart. */
  explode: number;
};

export type EngineCloseUp = Shared & {
  assembly: "engine";
  path: FluidPath | null;
  /** Counts up on every cold start; 0 when oil is already everywhere. */
  coldStarts: number;
};

export type DrivetrainCloseUp = Shared & {
  assembly: "drivetrain";
  gear: Gear;
  /** In a bend the outer wheel turns faster than the inner one. */
  isTurning: boolean;
};

export type ChassisCloseUp = Shared & {
  assembly: "chassis";
  /** Brake pedal, from 0 to 1. */
  brake: number;
  /** From -1, full right, to 1, full left. */
  steer: number;
  /** How rough the road is, from 0 to 1. */
  roughness: number;
};

export type CoolingCloseUp = Shared & {
  assembly: "cooling";
  /** Coolant temperature in °C. */
  temperature: number;
};

export type ExhaustCloseUp = Shared & { assembly: "exhaust" };

/** One group of systems on its own, taken out of the car. */
export type CloseUp =
  | EngineCloseUp
  | DrivetrainCloseUp
  | ChassisCloseUp
  | CoolingCloseUp
  | ExhaustCloseUp;

export type CloseUpOf<Id extends AssemblyId> = Extract<
  CloseUp,
  { assembly: Id }
>;

const still = { isRunning: false, explode: 0 };

/** How each assembly rests in the car and starts as a close-up. */
export const startingCloseUps: { [Id in AssemblyId]: CloseUpOf<Id> } = {
  engine: { ...still, assembly: "engine", rpm: 40, path: null, coldStarts: 0 },
  drivetrain: {
    ...still,
    assembly: "drivetrain",
    rpm: 30,
    gear: "1",
    isTurning: false,
  },
  chassis: {
    ...still,
    assembly: "chassis",
    rpm: 20,
    brake: 0,
    steer: 0,
    roughness: 0,
  },
  cooling: { ...still, assembly: "cooling", rpm: 40, temperature: 40 },
  exhaust: { ...still, assembly: "exhaust", rpm: 40 },
};

/** Fluids only flow through an assembled engine, so keep both in step. */
export function changeEngine(
  engine: EngineCloseUp,
  change: Partial<EngineCloseUp>,
): EngineCloseUp {
  const next = { ...engine, ...change };
  if (change.explode) return { ...next, path: null, coldStarts: 0 };
  if (change.path) {
    return {
      ...next,
      explode: 0,
      isRunning: true,
      coldStarts: change.coldStarts ?? 0,
    };
  }
  return next;
}

/** Speed of the shaft everything follows. Braking slows the wheels. */
export function shaftRpm(closeUp: CloseUp | null): number {
  if (!closeUp?.isRunning) return 0;
  const grip = closeUp.assembly === "chassis" ? 1 - closeUp.brake : 1;
  return closeUp.rpm * grip;
}
