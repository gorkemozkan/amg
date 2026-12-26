import type { SystemId } from "@/data/parts";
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
import type { SystemModel } from "./types";

export const systemModels: { [Id in SystemId]: SystemModel<Id> } = {
  "engine-block": engineBlock,
  "cylinder-head": cylinderHead,
  timing,
  "air-intake": airIntake,
  "ignition-fuel": ignitionFuel,
  cooling,
  drivetrain,
  brakes,
  suspension,
  exhaust,
  body,
  interior,
};
