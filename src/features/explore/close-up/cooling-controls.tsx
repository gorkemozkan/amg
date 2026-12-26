import type { CoolingCloseUp } from "@/scene/close-up/close-up";
import { FAN_STARTS_AT, thermostatOpening } from "@/scene/cooling/thermostat";
import { LabelledSlider } from "./labelled-slider";

type CoolingControlsProps = {
  closeUp: CoolingCloseUp;
  onChange: (closeUp: CoolingCloseUp) => void;
};

export function CoolingControls({ closeUp, onChange }: CoolingControlsProps) {
  const { temperature } = closeUp;
  const facts = [
    { label: "Termostat", value: openingText(thermostatOpening(temperature)) },
    {
      label: "Fan",
      value: temperature >= FAN_STARTS_AT ? "çalışıyor" : "duruyor",
    },
  ];
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <LabelledSlider
        label="Su sıcaklığı"
        valueText={`${temperature} °C`}
        value={temperature}
        min={20}
        max={110}
        step={1}
        onChange={(value) => onChange({ ...closeUp, temperature: value })}
      />
      <dl className="flex min-w-60 flex-1 gap-x-4 text-xs">
        {facts.map(({ label, value }) => (
          <div key={label} className="flex gap-1.5">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function openingText(opening: number): string {
  if (opening === 0) return "kapalı";
  if (opening === 1) return "tam açık";
  return `%${Math.round(opening * 100)} açık`;
}
