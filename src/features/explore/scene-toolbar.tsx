import { Focus, Palette, Rotate3d, Scan } from "lucide-react";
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
  return (
    <div
      role="toolbar"
      aria-label="3D görünüm"
      className="flex gap-1 rounded-xl border bg-background/80 p-1 backdrop-blur"
    >
      <ToolButton
        icon={Scan}
        label="Röntgen"
        hint={
          isCloseUp ? "Kapalı parçaların içini gösterir" : "Kasayı saydam yapar"
        }
        isActive={view.xray}
        onClick={() => onChange({ xray: !view.xray })}
      />
      <ToolButton
        icon={Focus}
        label="Tek göster"
        hint={
          hasSelection
            ? "Sadece seçileni bırakır"
            : "Önce bir sistem veya parça seç"
        }
        isActive={view.isolate}
        isDisabled={!hasSelection}
        onClick={() => onChange({ isolate: !view.isolate })}
      />
      <ToolButton
        icon={Palette}
        label="Durum"
        hint="Parçaları durumuna göre renklendirir"
        isActive={view.showsStatus}
        onClick={() => onChange({ showsStatus: !view.showsStatus })}
      />
      <ToolButton
        icon={Rotate3d}
        label="Ortala"
        hint="Kamerayı seçime geri döndürür"
        onClick={onResetCamera}
      />
    </div>
  );
}
