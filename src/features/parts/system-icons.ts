import {
  Armchair,
  CarFront,
  CircleStop,
  Cog,
  Cylinder,
  Flame,
  Layers,
  Link2,
  type LucideIcon,
  Thermometer,
  Waves,
  Wind,
  Workflow,
} from "lucide-react";
import type { SystemId } from "@/data/parts";

export const systemIcons: Record<SystemId, LucideIcon> = {
  "engine-block": Cylinder,
  "cylinder-head": Layers,
  timing: Link2,
  "air-intake": Wind,
  "ignition-fuel": Flame,
  cooling: Thermometer,
  drivetrain: Cog,
  brakes: CircleStop,
  suspension: Waves,
  exhaust: Workflow,
  body: CarFront,
  interior: Armchair,
};
