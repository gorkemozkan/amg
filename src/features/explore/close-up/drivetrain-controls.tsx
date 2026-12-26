import { CornerUpLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { DrivetrainCloseUp } from "@/scene/close-up/close-up";
import {
  engagedClutches,
  type Gear,
  gearRatio,
  gears,
  isConverterLocked,
} from "@/scene/drivetrain/gearbox";
import { ToolButton } from "../tool-button";

const gearNames: Record<Gear, string> = {
  R: "Geri vites",
  N: "Boş",
  "1": "1. vites",
  "2": "2. vites",
  "3": "3. vites",
  "4": "4. vites",
  "5": "5. vites",
};

const ratioFormat = new Intl.NumberFormat("tr-TR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function ratioText(gear: Gear): string {
  const ratio = gearRatio(gear);
  if (ratio === null) return "güç aktarılmıyor";
  return `${ratioFormat.format(Math.abs(ratio))} : 1`;
}

type DrivetrainControlsProps = {
  closeUp: DrivetrainCloseUp;
  onChange: (closeUp: DrivetrainCloseUp) => void;
};

export function DrivetrainControls({
  closeUp,
  onChange,
}: DrivetrainControlsProps) {
  const { gear, isTurning } = closeUp;
  const facts = [
    { label: "Oran", value: ratioText(gear) },
    { label: "Tutulan", value: engagedClutches[gear].join(", ") },
    {
      label: "Konvertör",
      value: isConverterLocked(gear) ? "kilitli" : "yağ üzerinden",
    },
  ];
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
      <fieldset className="flex gap-1">
        <legend className="sr-only">Vites</legend>
        {gears.map((option) => (
          <Button
            key={option}
            variant={option === gear ? "default" : "outline"}
            size="icon-sm"
            aria-label={gearNames[option]}
            aria-pressed={option === gear}
            onClick={() => onChange({ ...closeUp, gear: option })}
          >
            {option}
          </Button>
        ))}
      </fieldset>
      <ToolButton
        icon={CornerUpLeft}
        label="Sola viraj"
        hint="Diferansiyelin iki tekerleği farklı hızda döndürmesi"
        isActive={isTurning}
        onClick={() => onChange({ ...closeUp, isTurning: !isTurning })}
      />
      <dl className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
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
