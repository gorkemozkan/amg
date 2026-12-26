import { Checkbox } from "@/components/ui/checkbox";
import type { Issue } from "@/data/schema";

type MeasurementListProps = {
  measurements: Issue["measurements"];
  /** Left out where the list can only be read. */
  onToggle?: (name: string) => void;
};

export function MeasurementList({
  measurements,
  onToggle,
}: MeasurementListProps) {
  return (
    <ul className="divide-y rounded-lg border">
      {measurements.map(({ name, done }) => (
        <li key={name}>
          {/* biome-ignore lint/a11y/noLabelWithoutControl: Checkbox renders a button, which a label can wrap. */}
          <label className="flex gap-2.5 px-3 py-2">
            <Checkbox
              checked={done}
              disabled={!onToggle}
              onCheckedChange={onToggle && (() => onToggle(name))}
              className="mt-0.5 disabled:opacity-100"
            />
            {name}
          </label>
        </li>
      ))}
    </ul>
  );
}
