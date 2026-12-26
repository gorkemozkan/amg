import { LinkRow } from "@/components/link-row";
import { StatusDot } from "@/components/status-dot";
import type { Issue } from "@/data/schema";
import {
  issueStatusLabels,
  severityDotClasses,
  severityLabels,
} from "./issue-display";

export function IssueRow({ issue }: { issue: Issue }) {
  return (
    <LinkRow href={`/issues#${issue.id}`}>
      <StatusDot
        label={severityLabels[issue.severity]}
        dotClass={severityDotClasses[issue.severity]}
      />
      <span className="min-w-0 flex-1">{issue.title}</span>
      <span className="shrink-0 text-muted-foreground">
        {issueStatusLabels[issue.status]}
      </span>
    </LinkRow>
  );
}
