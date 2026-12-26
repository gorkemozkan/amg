import type { ComponentType } from "react";
import { FrictionGlow } from "../chassis/friction-glow";
import { CoolantFlow } from "../cooling/coolant-flow";
import { useSceneState } from "../core/scene-context";
import { PowerFlow } from "../drivetrain/power-flow";
import { EngineOverlay } from "../engine/engine-overlay";
import { GasFlow } from "../exhaust/gas-flow";
import type { AssemblyId } from "./assemblies";

const overlays: Record<AssemblyId, ComponentType> = {
  engine: EngineOverlay,
  drivetrain: PowerFlow,
  chassis: FrictionGlow,
  cooling: CoolantFlow,
  exhaust: GasFlow,
};

/** Flows and glows, which only make sense while everything is assembled. */
export function CloseUpOverlay() {
  const { closeUp } = useSceneState();
  if (!closeUp || closeUp.explode > 0) return null;
  const Overlay = overlays[closeUp.assembly];
  return <Overlay />;
}
