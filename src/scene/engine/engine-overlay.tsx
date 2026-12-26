import { useAssembly, useSceneState } from "../core/scene-context";
import { engineOrigin } from "../models/layout";
import { AirFlow } from "./air-flow";
import { CylinderGas } from "./cylinder-gas";
import { OilFlow } from "./oil-flow";

/** What burns in the cylinders and flows through the engine. */
export function EngineOverlay() {
  const { isolate } = useSceneState();
  const { path } = useAssembly("engine");
  return (
    <group position={engineOrigin}>
      {!isolate && path !== "oil" && <CylinderGas />}
      {path === "air" && <AirFlow />}
      {path === "oil" && <OilFlow />}
    </group>
  );
}
