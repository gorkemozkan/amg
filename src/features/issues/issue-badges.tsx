import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import type { Issue } from "@/data/schema";
import { cn } from "@/lib/utils";
import { severityLabelClasses, statusDisplay } from "./issue-display";

export function IssueStatusBadge({ status }: Pick<Issue, "status">) {
  const t = useTranslations("issues.statuses");
  const { icon: Icon, fill } = statusDisplay[status];
  return (
    <Badge className={cn("h-7 gap-1.5 px-3 text-background text-sm", fill)}>
      <Icon className="size-4!" />
      {t(status)}
    </Badge>
  );
}

export function SeverityBadge({ severity }: Pick<Issue, "severity">) {
  const t = useTranslations("issues.severities");
  return (
    <Badge className={severityLabelClasses[severity]}>{t(severity)}</Badge>
  );
}
