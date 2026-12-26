import {
  BrakeCalipers,
  BrakePads,
  BrakeWearSensors,
  FrontBrakeDiscs,
  RearBrakeDiscs,
} from "../chassis/brake-parts";
import type { SystemModel } from "./types";

export const brakes: SystemModel<"brakes"> = {
  parts: {
    "front-brake-discs": FrontBrakeDiscs,
    "rear-brake-discs": RearBrakeDiscs,
    "brake-pads": BrakePads,
    "brake-calipers": BrakeCalipers,
    "brake-wear-sensors": BrakeWearSensors,
  },
};
