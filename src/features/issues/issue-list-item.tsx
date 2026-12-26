import { Image as ImageIcon, ListChecks } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { getIssueTimeline } from "@/data/issue-timeline";
import { findPart } from "@/data/parts";
import type { Issue } from "@/data/schema";
import { useVehicleStore } from "@/data/vehicle-store";
import { useText } from "@/i18n/text";
import { useFormat } from "@/lib/format";
import { cn } from "@/lib/utils";
import { SeverityBadge } from "./issue-badges";
import { statusDisplay } from "./issue-display";

const SHOWN_PARTS = 2;

export function IssueListItem({ issue }: { issue: Issue }) {
  const t = useTranslations("issues");
  const text = useText();
  const format = useFormat();
  const serviceRecords = useVehicleStore((data) => data.serviceRecords);
  const latest = getIssueTimeline(issue, serviceRecords).at(-1);
  const { measurements, media } = issue;
  const hiddenParts = issue.partIds.length - SHOWN_PARTS;
  const measuredCount = measurements.filter(({ done }) => done).length;
  const { icon: StatusIcon, text: statusClass } = statusDisplay[issue.status];

  return (
    <li className="relative flex gap-3 px-4 py-3 transition-colors hover:bg-card">
      <StatusIcon
        role="img"
        aria-label={t(`statuses.${issue.status}`)}
        className={cn("mt-0.5 size-5 shrink-0", statusClass)}
      />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
          <h2 className="font-semibold">
            <Link
              href={`/issues/${issue.id}`}
              className="after:absolute after:inset-0"
            >
              {issue.title}
            </Link>
          </h2>
          <SeverityBadge severity={issue.severity} />
          {issue.partIds.slice(0, SHOWN_PARTS).map((partId) => (
            <Badge key={partId} variant="outline" className="max-sm:hidden">
              {text(findPart(partId).name)}
            </Badge>
          ))}
          {hiddenParts > 0 && (
            <span className="text-muted-foreground text-xs max-sm:hidden">
              +{hiddenParts}
            </span>
          )}
        </div>
        <p className="mt-1 line-clamp-1 text-muted-foreground text-sm">
          {issue.symptom}
        </p>
        {latest && (
          <p className="mt-1 text-muted-foreground text-xs">
            {t("lastActivity", { date: format.date(latest.date) })}
          </p>
        )}
      </div>
      <div className="flex shrink-0 gap-3 text-muted-foreground max-sm:hidden">
        {media.length > 0 && (
          <Count
            icon={<ImageIcon />}
            label={t("mediaCount", { count: media.length })}
          >
            {media.length}
          </Count>
        )}
        {measurements.length > 0 && (
          <Count
            icon={<ListChecks />}
            label={t("measured", {
              done: measuredCount,
              total: measurements.length,
            })}
          >
            {measuredCount}/{measurements.length}
          </Count>
        )}
      </div>
    </li>
  );
}

type CountProps = { icon: ReactNode; label: string; children: ReactNode };

function Count({ icon, label, children }: CountProps) {
  return (
    <span
      title={label}
      className="relative flex h-6 items-center gap-1 text-xs tabular-nums [&_svg]:size-4"
    >
      <span className="sr-only">{label}</span>
      <span aria-hidden className="flex items-center gap-1">
        {icon}
        {children}
      </span>
    </span>
  );
}
