import type { ReactNode } from "react";
import type { PartIdOf, SystemId } from "@/data/parts";
import type { Vec3 } from "../core/primitives";

/** Every part of the catalog needs a model; a missing one fails to compile. */
export type SystemModel<Id extends SystemId = SystemId> = {
  parts: Record<PartIdOf<Id>, () => ReactNode>;
  /** Origin of the coordinates used by the parts. Defaults to the car's. */
  origin?: Vec3;
  /** Surrounding casing that is not a part itself. */
  Casing?: () => ReactNode;
};
