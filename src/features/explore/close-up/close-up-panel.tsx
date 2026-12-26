import { Pause, Play } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import type { CloseUp } from "@/scene/close-up/close-up";
import { ChassisControls } from "./chassis-controls";
import { CoolingControls } from "./cooling-controls";
import { DrivetrainControls } from "./drivetrain-controls";
import { EngineControls } from "./engine-controls";
import { LabelledSlider, PercentSlider } from "./labelled-slider";
import { noteFor, thermostatLimits } from "./notes";
import { changeShared } from "./use-close-up";

type CloseUpPanelProps = {
  closeUp: CloseUp;
  onChange: (closeUp: CloseUp) => void;
};

export function CloseUpPanel({ closeUp, onChange }: CloseUpPanelProps) {
  const t = useTranslations("closeUp");
  const { isRunning, rpm, explode, assembly } = closeUp;
  const change = (shared: Parameters<typeof changeShared>[1]) =>
    onChange(changeShared(closeUp, shared));

  return (
    <section
      aria-label={t("controls")}
      className="space-y-3 border-t bg-background p-3"
    >
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button
          variant="outline"
          className="w-28"
          onClick={() => change({ isRunning: !isRunning })}
        >
          {isRunning ? <Pause /> : <Play />}
          {t(isRunning ? "pause" : "run")}
        </Button>
        <LabelledSlider
          label={t(assembly === "chassis" ? "wheelSpeed" : "engineSpeed")}
          valueText={t("rpm", { value: rpm })}
          value={rpm}
          min={10}
          max={assembly === "chassis" ? 60 : 120}
          step={5}
          onChange={(value) => change({ rpm: value })}
        />
        <PercentSlider
          label={t("explode")}
          value={explode}
          onChange={(value) => change({ explode: value })}
        />
      </div>
      <AssemblyControls closeUp={closeUp} onChange={onChange} />
      <CloseUpNote closeUp={closeUp} />
    </section>
  );
}

function AssemblyControls({ closeUp, onChange }: CloseUpPanelProps) {
  switch (closeUp.assembly) {
    case "engine":
      return <EngineControls closeUp={closeUp} onChange={onChange} />;
    case "drivetrain":
      return <DrivetrainControls closeUp={closeUp} onChange={onChange} />;
    case "chassis":
      return <ChassisControls closeUp={closeUp} onChange={onChange} />;
    case "cooling":
      return <CoolingControls closeUp={closeUp} onChange={onChange} />;
    case "exhaust":
      return null;
  }
}

function CloseUpNote({ closeUp }: { closeUp: CloseUp }) {
  const t = useTranslations("closeUp");
  const { note, legend } = noteFor(closeUp);
  return (
    // Room for the longest note, so the scene above never changes size.
    <div className="space-y-2 text-muted-foreground text-xs lg:min-h-22 xl:min-h-18">
      <p className="max-w-prose">{t(`notes.${note}`, thermostatLimits)}</p>
      {legend.length > 0 && (
        <ul className="flex flex-wrap gap-x-4 gap-y-1">
          {legend.map(({ name, color }) => (
            <li key={name} className="flex items-center gap-2">
              <span
                aria-hidden
                className="size-2 rounded-full"
                style={{ backgroundColor: color }}
              />
              {t(`legend.${name}`)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
