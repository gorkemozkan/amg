import type { ChassisCloseUp } from "@/scene/close-up/close-up";
import { LabelledSlider, PercentSlider } from "./labelled-slider";

type ChassisControlsProps = {
  closeUp: ChassisCloseUp;
  onChange: (closeUp: ChassisCloseUp) => void;
};

export function ChassisControls({ closeUp, onChange }: ChassisControlsProps) {
  const { brake, steer, roughness } = closeUp;
  // The slider follows the wheel: left is left.
  const percentRight = Math.round(-steer * 100);
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-3">
      <PercentSlider
        label="Fren pedalı"
        value={brake}
        onChange={(brake) => onChange({ ...closeUp, brake })}
      />
      <LabelledSlider
        label="Direksiyon"
        valueText={steerText(percentRight)}
        value={percentRight}
        min={-100}
        max={100}
        step={5}
        onChange={(value) => onChange({ ...closeUp, steer: -value / 100 })}
      />
      <PercentSlider
        label="Bozuk yol"
        value={roughness}
        onChange={(roughness) => onChange({ ...closeUp, roughness })}
      />
    </div>
  );
}

function steerText(percentRight: number): string {
  if (percentRight === 0) return "düz";
  return `%${Math.abs(percentRight)} ${percentRight > 0 ? "sağ" : "sol"}`;
}
