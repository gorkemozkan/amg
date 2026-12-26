import {
  AntiRollBars,
  ControlArms,
  StabilizerLinks,
} from "../chassis/arms-and-bars";
import { CoilSprings, ShockAbsorbers } from "../chassis/springs-and-shocks";
import { SteeringRack } from "../chassis/steering-rack";
import type { SystemModel } from "./types";

export const suspension: SystemModel<"suspension"> = {
  parts: {
    "shock-absorbers": ShockAbsorbers,
    "coil-springs": CoilSprings,
    "control-arms": ControlArms,
    "anti-roll-bar": AntiRollBars,
    "stabilizer-links": StabilizerLinks,
    "steering-rack": SteeringRack,
  },
};
