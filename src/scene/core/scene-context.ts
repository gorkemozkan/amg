import { createContext, useContext } from "react";
import type { PartStatus } from "@/data/part-status";
import type { PartId } from "@/data/parts";
import type { AssemblyId } from "../close-up/assemblies";
import { type CloseUpOf, startingCloseUps } from "../close-up/close-up";
import type { Selection, ViewOptions } from "./part-mode";

export type SceneState = ViewOptions & {
  selection: Selection;
  /** Null when parts keep their natural colours. */
  statuses: Record<PartId, PartStatus> | null;
  hoveredPartId: PartId | null;
  /** Written on the number plates. */
  plate: string;
};

export const SceneContext = createContext<SceneState | null>(null);

export function useSceneState(): SceneState {
  const state = useContext(SceneContext);
  if (!state) throw new Error("useSceneState needs a SceneContext provider");
  return state;
}

/** The state of one assembly: from its close-up, or at rest in the car. */
export function useAssembly<Id extends AssemblyId>(id: Id): CloseUpOf<Id> {
  const { closeUp } = useSceneState();
  return closeUp?.assembly === id
    ? (closeUp as CloseUpOf<Id>)
    : startingCloseUps[id];
}
