import type { Intersection, Object3D } from "three";
import { Mesh } from "three";
import type { PartId } from "@/data/parts";

function partGroupOf(object: Object3D | null): Object3D | null {
  if (!object || object.userData.partId) return object;
  return partGroupOf(object.parent);
}

function opacityOf(object: Object3D): number {
  if (!(object instanceof Mesh) || Array.isArray(object.material)) return 1;
  return object.material.opacity;
}

/**
 * The part the user means: solid parts win over the see-through housings in
 * front of them, then the outlined neighbours. Ghosts cannot be picked.
 */
export function pickPart(intersections: Intersection[]): PartId | null {
  let best: { partId: PartId; rank: number } | null = null;
  for (const { object } of intersections) {
    const group = partGroupOf(object);
    if (!group) continue;
    const { partId, mode } = group.userData;
    if (mode === "ghost") continue;
    const rank = mode === "nearby" ? 0 : opacityOf(object);
    if (!best || rank > best.rank) best = { partId, rank };
  }
  return best?.partId ?? null;
}
