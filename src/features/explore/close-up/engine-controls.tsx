import { Droplets, Snowflake, Wind } from "lucide-react";
import type { FluidPath } from "@/scene/close-up/assemblies";
import { changeEngine, type EngineCloseUp } from "@/scene/close-up/close-up";
import { ToolButton } from "../tool-button";

type EngineControlsProps = {
  closeUp: EngineCloseUp;
  onChange: (closeUp: EngineCloseUp) => void;
};

export function EngineControls({ closeUp, onChange }: EngineControlsProps) {
  const { path, coldStarts } = closeUp;
  const showPath = (next: FluidPath | null, coldStarts = 0) =>
    onChange(changeEngine(closeUp, { path: next, coldStarts }));

  return (
    <div className="-mx-1 flex flex-wrap gap-1">
      <ToolButton
        icon={Wind}
        label="Hava yolu"
        hint="Havanın filtreden egzoza yolu"
        isActive={path === "air"}
        onClick={() => showPath(path === "air" ? null : "air")}
      />
      <ToolButton
        icon={Droplets}
        label="Yağ yolu"
        hint="Yağın pompadan eksantriklere yolu"
        isActive={path === "oil" && coldStarts === 0}
        // From a cold start this goes back to the warm engine.
        onClick={() =>
          showPath(path === "oil" && coldStarts === 0 ? null : "oil")
        }
      />
      <ToolButton
        icon={Snowflake}
        label="Soğuk çalıştırma"
        hint="Yağ kartere süzülmüşken ilk turlar. Tekrar basınca baştan başlar"
        isActive={coldStarts > 0}
        onClick={() => showPath("oil", coldStarts + 1)}
      />
    </div>
  );
}
