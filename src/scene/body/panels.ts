import {
  aroundCorner,
  cowl,
  diffuser,
  frontBumper,
  frontRoofPanel,
  grille,
  headlight,
  lowerIntake,
  rearRoofPanel,
  roofGlass,
  seenFromAbove,
  seenFromFront,
  seenFromRear,
  seenFromSide,
  sideIntake,
  sideWindows,
  tailLight,
  wheelArches,
} from "./outlines";
import { createSkin, cut, type Field, type SkinMesh } from "./skin-mesh";

/** What is cut out of the skin, in this order. The rest is painted metal. */
const cuts = {
  wheelArches,
  headlight: aroundCorner("front", headlight),
  grille: seenFromFront(grille),
  lowerIntake: seenFromFront(lowerIntake),
  sideIntake: aroundCorner("front", sideIntake),
  tailLight: aroundCorner("rear", tailLight),
  diffuser: seenFromRear(diffuser),
  sideWindows: seenFromSide(sideWindows),
  frontRoofPanel: seenFromAbove(frontRoofPanel),
  rearRoofPanel: seenFromAbove(rearRoofPanel),
  roofGlass: seenFromAbove(roofGlass),
  cowl: seenFromAbove(cowl),
  frontBumper: aroundCorner("front", frontBumper),
} satisfies Record<string, Field>;

export type PanelName = keyof typeof cuts | "metal";

let panels: Record<PanelName, SkinMesh> | undefined;

/** The left half of every panel, worked out once when first needed. */
export function getPanel(name: PanelName): SkinMesh {
  panels ??= cutPanels();
  return panels[name];
}

function cutPanels(): Record<PanelName, SkinMesh> {
  let rest = createSkin();
  const found: Partial<Record<PanelName, SkinMesh>> = {};
  for (const name of Object.keys(cuts) as (keyof typeof cuts)[]) {
    const { inside, outside } = cut(rest, cuts[name]);
    found[name] = inside;
    rest = outside;
  }
  return { ...(found as Record<keyof typeof cuts, SkinMesh>), metal: rest };
}
