import { Focus, Palette, Rotate3d, Scan } from "lucide-react";
import { useTranslations } from "next-intl";
import { ToolButton } from "./tool-button";

export type SceneView = {
  xray: boolean;
  isolate: boolean;
  showsStatus: boolean;
};

type SceneToolbarProps = {
  view: SceneView;
  hasSelection: boolean;
  isCloseUp: boolean;
  onChange: (change: Partial<SceneView>) => void;
  onResetCamera: () => void;
};

export function SceneToolbar({
  view,
  hasSelection,
  isCloseUp,
  onChange,
  onResetCamera,
}: SceneToolbarProps) {
  const t = useTranslations("explore");
  return (
    <div
      role="toolbar"
      aria-label={t("toolbar")}
      className="flex gap-1 rounded-xl border bg-background/80 p-1 backdrop-blur"
    >
      <ToolButton
        icon={Scan}
        label={t("xray")}
        hint={t(isCloseUp ? "xrayParts" : "xrayBody")}
        isActive={view.xray}
        onClick={() => onChange({ xray: !view.xray })}
      />
      <ToolButton
        icon={Focus}
        label={t("isolate")}
        hint={t(hasSelection ? "isolateHint" : "isolateDisabled")}
        isActive={view.isolate}
        isDisabled={!hasSelection}
        onClick={() => onChange({ isolate: !view.isolate })}
      />
      <ToolButton
        icon={Palette}
        label={t("status")}
        hint={t("statusHint")}
        isActive={view.showsStatus}
        onClick={() => onChange({ showsStatus: !view.showsStatus })}
      />
      <ToolButton
        icon={Rotate3d}
        label={t("reset")}
        hint={t("resetHint")}
        onClick={onResetCamera}
      />
    </div>
  );
}
