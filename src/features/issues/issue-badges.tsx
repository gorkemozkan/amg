import { useTranslations } from "next-intl";
import { StatusBadge } from "@/components/status-badge";
import { Badge } from "@/components/ui/badge";
import type { Issue } from "@/data/schema";
import { severityDotClasses } from "./issue-display";

export function IssueBadges({ issue }: { issue: Issue }) {
  const t = useTranslations("issues");
  return (
    <>
      <StatusBadge
        label={t(`severities.${issue.severity}`)}
        dotClass={severityDotClasses[issue.severity]}
      />
      <Badge variant="secondary">{t(`statuses.${issue.status}`)}</Badge>
    </>
  );
}
