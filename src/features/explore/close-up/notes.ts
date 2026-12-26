import type messages from "@/i18n/messages/en.json";
import type {
  ChassisCloseUp,
  CloseUp,
  DrivetrainCloseUp,
  EngineCloseUp,
} from "@/scene/close-up/close-up";
import {
  airColors,
  coolantColors,
  exhaustColors,
  oilColors,
  powerColor,
  strokeColors,
} from "@/scene/close-up/flow-colors";
import { FULLY_OPEN_AT, OPENS_AT } from "@/scene/cooling/thermostat";

type CloseUpMessages = (typeof messages)["closeUp"];
type NoteName = keyof CloseUpMessages["notes"];
type Legend = { name: keyof CloseUpMessages["legend"]; color: string }[];
type Note = { note: NoteName; legend: Legend };

/** Filled into the thermostat notes. */
export const thermostatLimits = {
  opensAt: OPENS_AT,
  fullyOpenAt: FULLY_OPEN_AT,
};

const strokeLegend: Legend = [
  { name: "intake", color: strokeColors.intake },
  { name: "compression", color: strokeColors.compression },
  { name: "power", color: strokeColors.power },
  { name: "exhaustStroke", color: strokeColors.exhaust },
];
const airLegend: Legend = [
  { name: "coldAir", color: airColors.cold },
  { name: "hotAir", color: airColors.hot },
  { name: "exhaustGas", color: airColors.exhaust },
];
const oilLegend: Legend = [
  { name: "pressureOil", color: oilColors.pressure },
  { name: "returningOil", color: oilColors.returning },
];
const powerLegend: Legend = [{ name: "powerFlow", color: powerColor }];
const coolantLegend: Legend = [
  { name: "coldCoolant", color: coolantColors.cold },
  { name: "hotCoolant", color: coolantColors.hot },
];
const exhaustLegend: Legend = [
  { name: "rawGas", color: exhaustColors.raw },
  { name: "cleanedGas", color: exhaustColors.cleaned },
];

function engineNote({ path, coldStarts }: EngineCloseUp): Note {
  if (path === "air") return { note: "air", legend: airLegend };
  if (path === "oil") {
    return { note: coldStarts > 0 ? "coldStart" : "oil", legend: oilLegend };
  }
  return { note: "strokes", legend: strokeLegend };
}

function drivetrainNote({ gear, isTurning }: DrivetrainCloseUp): NoteName {
  if (isTurning) return "turning";
  if (gear === "N") return "neutral";
  if (gear === "R") return "reverse";
  return "forward";
}

function chassisNote({ brake, steer, roughness }: ChassisCloseUp): Note {
  if (brake > 0) {
    return { note: "braking", legend: [{ name: "heat", color: powerColor }] };
  }
  if (roughness > 0) return { note: "rough", legend: [] };
  if (steer !== 0) return { note: "steering", legend: [] };
  return { note: "chassis", legend: [] };
}

/** Explains what the close-up shows at this moment. */
export function noteFor(closeUp: CloseUp): Note {
  if (closeUp.explode > 0) return { note: "exploded", legend: [] };
  switch (closeUp.assembly) {
    case "engine":
      return engineNote(closeUp);
    case "drivetrain":
      return { note: drivetrainNote(closeUp), legend: powerLegend };
    case "chassis":
      return chassisNote(closeUp);
    case "cooling":
      return {
        note:
          closeUp.temperature < OPENS_AT
            ? "thermostatClosed"
            : "thermostatOpen",
        legend: coolantLegend,
      };
    case "exhaust":
      return { note: "exhaust", legend: exhaustLegend };
  }
}
