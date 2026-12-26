import { CornerUpLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { useFormat } from "@/lib/format";
import type { DrivetrainCloseUp } from "@/scene/close-up/close-up";
import {
  engagedClutches,
  type Gear,
  gearRatio,
  gears,
  isConverterLocked,
} from "@/scene/drivetrain/gearbox";
import { ToolButton } from "../tool-button";

type DrivetrainControlsProps = {
  closeUp: DrivetrainCloseUp;
  onChange: (closeUp: DrivetrainCloseUp) => void;
};

export function DrivetrainControls({
  closeUp,
  onChange,
}: DrivetrainControlsProps) {
  const t = useTranslations("closeUp");
  const format = useFormat();
  const { gear, isTurning } = closeUp;
  const ratio = gearRatio(gear);
  const gearName = (option: Gear) =>
    option === "R" || option === "N"
      ? t(`gears.${option}`)
      : t("gears.forward", { gear: option });
  const facts = [
    {
      label: t("ratio"),
      value:
        ratio === null
          ? t("noPower")
          : `${format.twoDecimals(Math.abs(ratio))} : 1`,
    },
    { label: t("held"), value: engagedClutches[gear].join(", ") },
    {
      label: t("converter"),
      value: t(isConverterLocked(gear) ? "locked" : "throughOil"),
    },
  ];
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
      <fieldset className="flex gap-1">
        <legend className="sr-only">{t("gear")}</legend>
        {gears.map((option) => (
          <Button
            key={option}
            variant={option === gear ? "default" : "outline"}
            size="icon-sm"
            aria-label={gearName(option)}
            aria-pressed={option === gear}
            onClick={() => onChange({ ...closeUp, gear: option })}
          >
            {option}
          </Button>
        ))}
      </fieldset>
      <ToolButton
        icon={CornerUpLeft}
        label={t("turn")}
        hint={t("turnHint")}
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
