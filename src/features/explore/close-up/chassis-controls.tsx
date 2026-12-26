import { useTranslations } from "next-intl";
import { useFormat } from "@/lib/format";
import type { ChassisCloseUp } from "@/scene/close-up/close-up";
import { LabelledSlider, PercentSlider } from "./labelled-slider";

type ChassisControlsProps = {
  closeUp: ChassisCloseUp;
  onChange: (closeUp: ChassisCloseUp) => void;
};

export function ChassisControls({ closeUp, onChange }: ChassisControlsProps) {
  const t = useTranslations("closeUp");
  const format = useFormat();
  const { brake, steer, roughness } = closeUp;
  // The slider follows the wheel: left is left.
  const percentRight = Math.round(-steer * 100);
  const steerText = () => {
    if (percentRight === 0) return t("straight");
    const percent = format.percent(Math.abs(steer));
    return t(percentRight > 0 ? "steerRight" : "steerLeft", { percent });
  };
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-3">
      <PercentSlider
        label={t("brake")}
        value={brake}
        onChange={(brake) => onChange({ ...closeUp, brake })}
      />
      <LabelledSlider
        label={t("steering")}
        valueText={steerText()}
        value={percentRight}
        min={-100}
        max={100}
        step={5}
        onChange={(value) => onChange({ ...closeUp, steer: -value / 100 })}
      />
      <PercentSlider
        label={t("rough")}
        value={roughness}
        onChange={(roughness) => onChange({ ...closeUp, roughness })}
      />
    </div>
  );
}
