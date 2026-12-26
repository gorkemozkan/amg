import { useTranslations } from "next-intl";
import { Checkbox } from "@/components/ui/checkbox";
import { saveIssue } from "@/data/actions";
import type { Issue } from "@/data/schema";

export function MeasurementList({ issue }: { issue: Issue }) {
  const t = useTranslations("issues");
  if (issue.measurements.length === 0) return null;

  const toggle = (name: string) =>
    saveIssue({
      ...issue,
      measurements: issue.measurements.map((measurement) =>
        measurement.name === name
          ? { ...measurement, done: !measurement.done }
          : measurement,
      ),
    });

  return (
    <div>
      <h3 className="font-medium">{t("measurements")}</h3>
      <ul className="mt-2 divide-y rounded-lg border">
        {issue.measurements.map(({ name, done }) => (
          <li key={name}>
            {/* biome-ignore lint/a11y/noLabelWithoutControl: Checkbox renders a button, which a label can wrap. */}
            <label className="flex gap-2.5 px-3 py-2">
              <Checkbox
                checked={done}
                onCheckedChange={() => toggle(name)}
                className="mt-0.5"
              />
              {name}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
