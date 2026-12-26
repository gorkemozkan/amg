import { useTranslations } from "next-intl";
import { useFormat } from "@/lib/format";
import type { CoolingCloseUp } from "@/scene/close-up/close-up";
import { FAN_STARTS_AT, thermostatOpening } from "@/scene/cooling/thermostat";
import { LabelledSlider } from "./labelled-slider";

type CoolingControlsProps = {
  closeUp: CoolingCloseUp;
  onChange: (closeUp: CoolingCloseUp) => void;
};

export function CoolingControls({ closeUp, onChange }: CoolingControlsProps) {
  const t = useTranslations("closeUp");
  const format = useFormat();
  const { temperature } = closeUp;
  const openingText = (opening: number) => {
    if (opening === 0) return t("closed");
    if (opening === 1) return t("fullyOpen");
    return t("partlyOpen", { percent: format.percent(opening) });
  };
  const facts = [
    {
      label: t("thermostat"),
      value: openingText(thermostatOpening(temperature)),
    },
    {
      label: t("fan"),
      value: t(temperature >= FAN_STARTS_AT ? "fanOn" : "fanOff"),
    },
  ];
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <LabelledSlider
        label={t("coolantTemperature")}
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
