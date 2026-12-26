import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { findPart } from "@/data/parts";
import type { SharedIssue } from "@/data/shared-issue";
import {
  IssueStatusBadge,
  SeverityBadge,
} from "@/features/issues/issue-badges";
import { IssueDetails, SidebarSection } from "@/features/issues/issue-details";
import { MeasurementList } from "@/features/issues/measurement-list";
import { MediaGallery } from "@/features/issues/media-gallery";
import { useText } from "@/i18n/text";
import { useFormat } from "@/lib/format";

type SharedIssueViewProps = SharedIssue & {
  mediaUrls: Record<string, string>;
};

export function SharedIssueView({
  vehicle,
  issue,
  timeline,
  mediaUrls,
}: SharedIssueViewProps) {
  const t = useTranslations();
  const text = useText();
  const format = useFormat();
  const { mileage } = vehicle;

  return (
    <article className="text-sm">
      <header className="mb-6 border-b pb-5">
        <p className="text-muted-foreground">
          {[
            vehicle.name,
            vehicle.trim,
            mileage &&
              `${format.km(mileage.km)} (${format.date(mileage.date)})`,
          ]
            .filter(Boolean)
            .join(" · ")}
        </p>
        <h1 className="mt-2 text-balance font-semibold text-2xl tracking-tight">
          {issue.title}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <IssueStatusBadge status={issue.status} />
          <SeverityBadge severity={issue.severity} />
        </div>
      </header>
      <IssueDetails
        issue={issue}
        timeline={timeline}
        media={<MediaGallery media={issue.media} urls={mediaUrls} />}
        sidebar={
          <>
            {issue.partIds.length > 0 && (
              <SidebarSection title={t("common.relatedParts")}>
                <ul className="flex flex-wrap gap-1.5">
                  {issue.partIds.map((partId) => (
                    <li key={partId}>
                      <Badge variant="secondary">
                        {text(findPart(partId).name)}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </SidebarSection>
            )}
            {issue.measurements.length > 0 && (
              <SidebarSection title={t("issues.measurements")}>
                <MeasurementList measurements={issue.measurements} />
              </SidebarSection>
            )}
          </>
        }
      />
    </article>
  );
}
