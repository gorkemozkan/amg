import { airIntake } from "./air-intake";
import { body } from "./body";
import { brakes } from "./brakes";
import { cooling } from "./cooling";
import { cylinderHead } from "./cylinder-head";
import { drivetrain } from "./drivetrain";
import { engineBlock } from "./engine-block";
import { exhaust } from "./exhaust";
import { ignitionFuel } from "./ignition-fuel";
import { interior } from "./interior";
import { suspension } from "./suspension";
import { timing } from "./timing";
import type { PartDefinition, SystemDefinition } from "./types";

export type { PartDefinition, PartSpec, SystemDefinition } from "./types";

const catalog = [
  engineBlock,
  cylinderHead,
  timing,
  airIntake,
  ignitionFuel,
  cooling,
  drivetrain,
  brakes,
  suspension,
  exhaust,
  body,
  interior,
] as const;

export type SystemId = (typeof catalog)[number]["id"];
export type PartId = (typeof catalog)[number]["parts"][number]["id"];
export type PartIdOf<Id extends SystemId> = Extract<
  (typeof catalog)[number],
  { id: Id }
>["parts"][number]["id"];

export type Part = PartDefinition & { id: PartId; systemId: SystemId };
export type System = SystemDefinition & { id: SystemId };

export const systems: readonly System[] = catalog;

export const parts: readonly Part[] = catalog.flatMap((system) =>
  system.parts.map((part) => ({ ...part, systemId: system.id })),
);

const partsById = new Map<string, Part>(parts.map((part) => [part.id, part]));
const systemsById = new Map<string, System>(
  systems.map((system) => [system.id, system]),
);

export function findPart(id: PartId): Part;
export function findPart(id: string): Part | undefined;
export function findPart(id: string): Part | undefined {
  return partsById.get(id);
}

export function findSystem(id: string): System | undefined {
  return systemsById.get(id);
}

export function isPartId(id: string): id is PartId {
  return partsById.has(id);
}

export function partsOfSystem(systemId: SystemId): Part[] {
  return parts.filter((part) => part.systemId === systemId);
}

export function partPath(part: Part): string {
  return `/explore/${part.systemId}/${part.id}`;
}
