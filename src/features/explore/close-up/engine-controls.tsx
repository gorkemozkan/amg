import { Droplets, Snowflake, Wind } from "lucide-react";
import { useTranslations } from "next-intl";
import type { FluidPath } from "@/scene/close-up/assemblies";
import { changeEngine, type EngineCloseUp } from "@/scene/close-up/close-up";
import { ToolButton } from "../tool-button";

type EngineControlsProps = {
  closeUp: EngineCloseUp;
  onChange: (closeUp: EngineCloseUp) => void;
};

export function EngineControls({ closeUp, onChange }: EngineControlsProps) {
  const t = useTranslations("closeUp");
  const { path, coldStarts } = closeUp;
  const showPath = (next: FluidPath | null, coldStarts = 0) =>
    onChange(changeEngine(closeUp, { path: next, coldStarts }));

  return (
    <div className="-mx-1 flex flex-wrap gap-1">
      <ToolButton
        icon={Wind}
        label={t("air")}
        hint={t("airHint")}
        isActive={path === "air"}
        onClick={() => showPath(path === "air" ? null : "air")}
      />
      <ToolButton
        icon={Droplets}
        label={t("oil")}
        hint={t("oilHint")}
        isActive={path === "oil" && coldStarts === 0}
        // From a cold start this goes back to the warm engine.
        onClick={() =>
          showPath(path === "oil" && coldStarts === 0 ? null : "oil")
        }
      />
      <ToolButton
        icon={Snowflake}
        label={t("coldStart")}
        hint={t("coldStartHint")}
        isActive={coldStarts > 0}
        onClick={() => showPath("oil", coldStarts + 1)}
      />
    </div>
  );
}
