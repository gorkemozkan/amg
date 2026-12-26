import { Slider } from "@/components/ui/slider";
import { useFormat } from "@/lib/format";

type LabelledSliderProps = {
  label: string;
  valueText: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
};

export function LabelledSlider({
  label,
  valueText,
  value,
  onChange,
  ...range
}: LabelledSliderProps) {
  return (
    <div className="min-w-36 flex-1 space-y-2">
      <div className="flex justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="tabular-nums">{valueText}</span>
      </div>
      <Slider
        aria-label={label}
        aria-valuetext={valueText}
        value={[value]}
        onValueChange={([next]) => onChange(next)}
        {...range}
      />
    </div>
  );
}

type PercentSliderProps = {
  label: string;
  /** From 0 to 1. */
  value: number;
  onChange: (value: number) => void;
};

export function PercentSlider({ label, value, onChange }: PercentSliderProps) {
  const format = useFormat();
  const percent = Math.round(value * 100);
  return (
    <LabelledSlider
      label={label}
      valueText={format.percent(value)}
      value={percent}
      min={0}
      max={100}
      step={1}
      onChange={(next) => onChange(next / 100)}
    />
  );
}
