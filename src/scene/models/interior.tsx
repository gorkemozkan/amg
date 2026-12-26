import {
  CenterConsole,
  CruiseControl,
  GearSelector,
  SteeringWheel,
} from "../interior/controls";
import { AirVents, Dashboard } from "../interior/dashboard";
import { DoorSwitches, DoorTrim } from "../interior/doors";
import { SamModules } from "../interior/sam-modules";
import { SeatBolts, Seats } from "../interior/seats";
import type { SystemModel } from "./types";

export const interior: SystemModel<"interior"> = {
  parts: {
    seats: Seats,
    "seat-bolts": SeatBolts,
    dashboard: Dashboard,
    "air-vents": AirVents,
    "door-trim": DoorTrim,
    "door-switches": DoorSwitches,
    "steering-wheel": SteeringWheel,
    "cruise-control": CruiseControl,
    "center-console": CenterConsole,
    "gear-selector": GearSelector,
    "sam-modules": SamModules,
  },
};
