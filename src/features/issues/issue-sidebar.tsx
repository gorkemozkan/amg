import { Share2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAccount } from "@/data/account/account";
import { updateIssue } from "@/data/actions";
import { type Issue, issueSchema } from "@/data/schema";
import { PartLinks } from "@/features/parts/part-links";
import { SidebarSection } from "./issue-details";
import { MeasurementList } from "./measurement-list";
import { ShareDialog } from "./share-dialog";

/** What can be changed at a glance, without opening the form. */
export function IssueSidebar({ issue }: { issue: Issue }) {
  const t = useTranslations();
  const { account } = useAccount();
  const [isSharing, setIsSharing] = useState(false);

  const toggleMeasurement = (name: string) =>
    updateIssue(issue.id, ({ measurements }) => ({
      measurements: measurements.map((measurement) =>
        measurement.name === name
          ? { ...measurement, done: !measurement.done }
          : measurement,
      ),
    }));

  return (
    <>
      <div className="grid grid-cols-2 gap-x-4 lg:grid-cols-1">
        <SidebarSection title={t("issues.status")}>
          <Choice
            label={t("issues.status")}
            value={issue.status}
            options={issueSchema.shape.status.options.map((status) => ({
              value: status,
              label: t(`issues.statuses.${status}`),
            }))}
            onChange={(status) => updateIssue(issue.id, () => ({ status }))}
          />
        </SidebarSection>
        <SidebarSection title={t("issues.severity")}>
          <Choice
            label={t("issues.severity")}
            value={issue.severity}
            options={issueSchema.shape.severity.options.map((severity) => ({
              value: severity,
              label: t(`issues.severities.${severity}`),
            }))}
            onChange={(severity) => updateIssue(issue.id, () => ({ severity }))}
          />
        </SidebarSection>
      </div>
      {issue.partIds.length > 0 && (
        <SidebarSection title={t("common.relatedParts")}>
          <PartLinks partIds={issue.partIds} />
        </SidebarSection>
      )}
      {issue.measurements.length > 0 && (
        <SidebarSection title={t("issues.measurements")}>
          <MeasurementList
            measurements={issue.measurements}
            onToggle={toggleMeasurement}
          />
        </SidebarSection>
      )}
      {account && (
        <div className="py-4">
          <Button
            variant="outline"
            className="w-full"
            onClick={() => setIsSharing(true)}
          >
            <Share2 />
            {t("share.button")}
          </Button>
          {isSharing && (
            <ShareDialog issue={issue} onClose={() => setIsSharing(false)} />
          )}
        </div>
      )}
    </>
  );
}

type ChoiceProps<Value extends string> = {
  label: string;
  value: Value;
  options: { value: Value; label: string }[];
  onChange: (value: Value) => void;
};

function Choice<Value extends string>({
  label,
  value,
  options,
  onChange,
}: ChoiceProps<Value>) {
  return (
    <Select value={value} onValueChange={(next) => onChange(next as Value)}>
      <SelectTrigger aria-label={label} className="w-full">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
