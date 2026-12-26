import type { PartId, SystemId } from "@/data/parts";
import { assemblies, isInAssembly, isOnPath } from "../close-up/assemblies";
import type { CloseUp } from "../close-up/close-up";

/**
 * How a part is drawn: `solid` normally, `highlighted` when picked out among
 * other solid parts, `nearby` as a clear outline for the rest of the selected
 * part's system, `ghost` as a faint outline, `hidden` not at all.
 */
export type PartMode = "solid" | "highlighted" | "nearby" | "ghost" | "hidden";

export type Selection = { systemId?: SystemId; partId?: PartId };
export type ViewOptions = {
  xray: boolean;
  isolate: boolean;
  /** Null while the whole car is shown. */
  closeUp: CloseUp | null;
};

type ScenePart = { id: PartId; systemId: SystemId };

/** Outer skin that hides everything behind it unless x-ray is on. */
const skinParts: readonly PartId[] = [
  "paint",
  "headlights",
  "front-bumper",
  "front-grille",
  "rear-spoiler",
  "windows",
  "wipers",
  "sunroof",
];

export function getPartMode(
  part: ScenePart,
  selection: Selection,
  { xray, isolate, closeUp }: ViewOptions,
): PartMode {
  if (closeUp && !isInAssembly(part.id, closeUp.assembly)) {
    const { surroundings } = assemblies[closeUp.assembly];
    const isShown = surroundings.includes(part.id) && !isolate;
    return isShown && !closeUp.explode ? "ghost" : "hidden";
  }

  if (!selection.systemId) {
    if (closeUp?.assembly === "engine" && closeUp.path) {
      return isOnPath(part.id, closeUp.path) ? "solid" : "ghost";
    }
    const covers = closeUp ? assemblies[closeUp.assembly].covers : skinParts;
    const isInTheWay = covers.includes(part.id) && !closeUp?.explode;
    return xray && isInTheWay ? "ghost" : "solid";
  }

  const isSelected = selection.partId
    ? part.id === selection.partId
    : part.systemId === selection.systemId;

  // Parts under the skin cannot be seen unless the rest is dimmed.
  const dimsOthers = xray || (!closeUp && selection.systemId !== "body");

  if (isSelected) return dimsOthers || isolate ? "solid" : "highlighted";
  if (isolate) return "hidden";
  if (!dimsOthers) return "solid";
  return part.systemId === selection.systemId ? "nearby" : "ghost";
}
