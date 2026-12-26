import { useTranslations } from "next-intl";
import { LinkRow } from "@/components/link-row";
import { StatusDot } from "@/components/status-dot";
import type { Issue } from "@/data/schema";
import { severityDotClasses } from "./issue-display";

export function IssueRow({ issue }: { issue: Issue }) {
  const t = useTranslations("issues");
  return (
    <LinkRow href={`/issues/${issue.id}`}>
      <StatusDot
        label={t(`severities.${issue.severity}`)}
        dotClass={severityDotClasses[issue.severity]}
      />
      <span className="min-w-0 flex-1">{issue.title}</span>
      <span className="shrink-0 text-muted-foreground">
        {t(`statuses.${issue.status}`)}
      </span>
    </LinkRow>
  );
}
