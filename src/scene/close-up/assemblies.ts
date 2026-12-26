import { type PartId, partsOfSystem, type SystemId } from "@/data/parts";
import type { Selection } from "../core/part-mode";
import type { Vec3 } from "../core/primitives";
import type { CloseUp } from "./close-up";

export const assemblyIds = [
  "engine",
  "drivetrain",
  "chassis",
  "cooling",
  "exhaust",
] as const;
export type AssemblyId = (typeof assemblyIds)[number];

type Assembly = {
  systems: readonly SystemId[];
  /** Parts of other systems that belong to it as well. */
  attached: readonly PartId[];
  /** Drawn as an outline, only to show where the assembly sits. */
  surroundings: readonly PartId[];
  /** Hide what moves inside unless x-ray is on. */
  covers: readonly PartId[];
  /** Reach far out and would push the rest out of the middle of the view. */
  outlying: readonly PartId[];
};

export const assemblies: Record<AssemblyId, Assembly> = {
  engine: {
    systems: [
      "engine-block",
      "cylinder-head",
      "timing",
      "air-intake",
      "ignition-fuel",
    ],
    attached: [
      "exhaust-manifold",
      "catalytic-converter",
      "water-pump",
      "thermostat",
    ],
    surroundings: [],
    covers: [
      "valve-cover",
      "engine-undertray",
      "air-filter",
      "intercooler",
      "lpg-system",
    ],
    outlying: ["engine-undertray", "intercooler", "air-filter", "lpg-system"],
  },
  drivetrain: {
    systems: ["drivetrain"],
    attached: [],
    surroundings: ["crankshaft"],
    covers: [],
    outlying: ["driveshaft", "differential", "axle-shafts"],
  },
  chassis: {
    systems: ["brakes", "suspension"],
    attached: ["wheels", "wheel-bolts", "tires"],
    surroundings: [],
    covers: ["wheels", "wheel-bolts", "tires"],
    outlying: [],
  },
  cooling: {
    systems: ["cooling"],
    attached: [],
    surroundings: ["engine-block-housing", "cylinder-head-housing"],
    covers: [],
    outlying: ["cabin-filter"],
  },
  exhaust: {
    systems: ["exhaust"],
    attached: [],
    surroundings: ["engine-block-housing", "cylinder-head-housing"],
    covers: [],
    outlying: [],
  },
};

function partsOf({ systems, attached }: Assembly): readonly PartId[] {
  const own = systems.flatMap((id) => partsOfSystem(id).map(({ id }) => id));
  return [...own, ...attached];
}

const assemblyParts: Record<AssemblyId, ReadonlySet<PartId>> = {
  engine: new Set(partsOf(assemblies.engine)),
  drivetrain: new Set(partsOf(assemblies.drivetrain)),
  chassis: new Set(partsOf(assemblies.chassis)),
  cooling: new Set(partsOf(assemblies.cooling)),
  exhaust: new Set(partsOf(assemblies.exhaust)),
};

export function isInAssembly(partId: PartId, id: AssemblyId): boolean {
  return assemblyParts[id].has(partId);
}

/** Whether the selection can be shown in the close-up of an assembly. */
export function containsSelection(
  id: AssemblyId,
  { systemId, partId }: Selection,
): boolean {
  if (partId) return isInAssembly(partId, id);
  return !systemId || assemblies[id].systems.includes(systemId);
}

/** The assembly to switch to when another part of the car is opened. */
export function findAssembly(selection: Selection): AssemblyId | undefined {
  return assemblyIds.find((id) => containsSelection(id, selection));
}

export type FluidPath = "air" | "oil";

const pathParts: Record<FluidPath, ReadonlySet<PartId>> = {
  air: new Set<PartId>([
    "air-filter",
    "supercharger",
    "intercooler",
    "throttle-body",
    "intake-manifold",
    "valves",
    "pistons",
    "exhaust-manifold",
    "catalytic-converter",
  ]),
  oil: new Set<PartId>([
    "engine-oil",
    "oil-pump",
    "oil-filter",
    "oil-line",
    "crankshaft",
    "camshafts",
    "camshaft-adjusters",
    "timing-chain",
    "timing-chain-tensioner",
    "timing-chain-guides",
  ]),
};

export function isOnPath(partId: PartId, path: FluidPath): boolean {
  return pathParts[path].has(partId);
}

/**
 * How far each part moves when the engine is taken apart, in metres and in the
 * direction it comes off. Parts that are not listed stay in place.
 */
const explodeOffsets: Record<AssemblyId, Partial<Record<PartId, Vec3>>> = {
  engine: {
    // Down
    crankshaft: [0, -0.24, 0],
    "oil-pump": [0, -0.32, 0.12],
    "oil-pan": [0, -0.44, 0],
    "engine-oil": [0, -0.44, 0],
    "engine-undertray": [0, -0.56, 0],
    // Up
    "connecting-rods": [0, 0.16, 0],
    pistons: [0, 0.24, 0],
    "cylinder-head-housing": [0, 0.4, 0],
    valves: [0, 0.54, 0],
    camshafts: [0, 0.66, 0],
    "spark-plugs": [0, 0.74, 0],
    "ignition-coils": [0, 0.8, 0],
    "valve-cover": [0, 0.92, 0],
    "pcv-system": [0.04, 1, -0.12],
    // Forward
    "timing-chain-guides": [0, 0, 0.2],
    "timing-chain-tensioner": [-0.12, 0, 0.2],
    "timing-chain": [0, 0, 0.32],
    "crankshaft-sprocket": [0, 0, 0.44],
    "camshaft-adjusters": [0, 0, 0.44],
    "water-pump": [-0.22, 0, 0.24],
    thermostat: [0.2, 0.06, 0.5],
    intercooler: [0, -0.1, 0.42],
    "lpg-system": [-0.24, 0.2, 0.2],
    // Left
    "intake-manifold": [0.2, 0.12, 0],
    "fuel-injectors": [0.16, 0.26, 0],
    "fuel-rail": [0.2, 0.34, 0],
    "throttle-body": [0.24, 0.12, -0.26],
    supercharger: [0.42, -0.06, 0],
    "air-filter": [0.42, 0.3, 0],
    "oil-filter": [0.24, -0.12, 0.2],
    "oil-line": [0.2, -0.16, -0.16],
    // Right
    "oil-dipstick": [-0.2, 0.2, 0],
    "exhaust-manifold": [-0.3, 0.06, 0],
    "catalytic-converter": [-0.4, -0.1, 0],
  },
  drivetrain: {
    // Down
    "valve-body": [0, -0.2, 0],
    "atf-filter": [0, -0.3, 0],
    "atf-fluid": [0, -0.42, 0],
    "transmission-mount": [0, -0.22, -0.1],
    // Along the shaft
    "torque-converter": [0, 0, 0.24],
    "planetary-gears": [0, 0.3, 0],
    driveshaft: [0, 0, -0.16],
    differential: [0, 0, -0.3],
    "axle-shafts": [0, 0, -0.62],
    "engine-mounts": [0, -0.1, 0.24],
  },
  // Parts of the wheels come off sideways; see `pull` of WheelCorner.
  chassis: {
    "coil-springs": [0, 0.3, 0],
    "shock-absorbers": [0, 0.7, 0],
    "control-arms": [0, -0.14, 0],
    "stabilizer-links": [0, -0.26, 0],
    "anti-roll-bar": [0, -0.36, 0],
    "steering-rack": [0, -0.02, 0.4],
  },
  cooling: {
    radiator: [0, 0, 0.5],
    "expansion-tank": [-0.25, 0.2, 0],
    "water-pump": [-0.2, -0.08, 0.1],
    thermostat: [0.06, 0.24, 0.1],
    "heater-core": [0, 0.1, -0.35],
    "cabin-filter": [0, 0.3, -0.35],
  },
  exhaust: {
    "exhaust-manifold": [0, 0.2, 0.3],
    "catalytic-converter": [0, 0.06, 0.12],
    "exhaust-pipes": [0, 0, -0.1],
    muffler: [0, 0, -0.45],
  },
};

const IN_PLACE: Vec3 = [0, 0, 0];

export function explodeOffset(partId: PartId, closeUp: CloseUp | null): Vec3 {
  if (!closeUp) return IN_PLACE;
  const [x, y, z] = explodeOffsets[closeUp.assembly][partId] ?? IN_PLACE;
  const { explode } = closeUp;
  return [x * explode, y * explode, z * explode];
}

/** The parts the camera should fit when nothing is selected. */
export function framedParts(closeUp: CloseUp): PartId[] {
  if (closeUp.assembly === "engine" && closeUp.path) {
    return [...pathParts[closeUp.path]];
  }
  if (closeUp.assembly === "drivetrain" && closeUp.isTurning) {
    return ["differential", "axle-shafts"];
  }
  const { outlying } = assemblies[closeUp.assembly];
  return [...assemblyParts[closeUp.assembly]].filter(
    (id) => !outlying.includes(id) || closeUp.explode > 0,
  );
}
