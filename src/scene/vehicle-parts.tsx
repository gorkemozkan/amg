import type { ComponentType } from "react";
import { partsOfSystem, systems } from "@/data/parts";
import { CasingGroup, PartGroup } from "./core/part-group";
import type { Vec3 } from "./core/primitives";
import { useSceneState } from "./core/scene-context";
import { systemModels } from "./models";

const CAR_ORIGIN: Vec3 = [0, 0, 0];

export function VehicleParts() {
  const { selection, isolate, closeUp } = useSceneState();

  return systems.map((system) => {
    const { origin = CAR_ORIGIN, Casing, parts } = systemModels[system.id];
    const models: Record<string, ComponentType> = parts;
    const isShown = !closeUp || system.id === closeUp.assembly;
    const showsCasing =
      isShown && (!isolate || selection.systemId === system.id);
    return (
      <group
        key={system.id}
        position={origin}
        userData={{ systemId: system.id }}
      >
        {Casing && showsCasing && (
          <CasingGroup>
            <Casing />
          </CasingGroup>
        )}
        {partsOfSystem(system.id).map((part) => {
          const Model = models[part.id];
          return (
            <PartGroup key={part.id} partId={part.id} systemId={system.id}>
              <Model />
            </PartGroup>
          );
        })}
      </group>
    );
  });
}
