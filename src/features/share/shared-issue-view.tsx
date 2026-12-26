import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { findPart } from "@/data/parts";
import type { SharedIssue } from "@/data/shared-issue";
import { IssueBadges } from "@/features/issues/issue-badges";
import { IssueDetails } from "@/features/issues/issue-details";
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
  const t = useTranslations("common");
  const text = useText();
  const format = useFormat();
  const { mileage } = vehicle;

  return (
    <article className="text-sm">
      <header>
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
        <div className="mt-3 flex flex-wrap gap-1.5">
          <IssueBadges issue={issue} />
        </div>
        {issue.partIds.length > 0 && (
          <ul
            aria-label={t("relatedParts")}
            className="mt-1.5 flex flex-wrap gap-1.5"
          >
            {issue.partIds.map((partId) => (
              <li key={partId}>
                <Badge variant="outline">{text(findPart(partId).name)}</Badge>
              </li>
            ))}
          </ul>
        )}
      </header>
      <Card className="mt-6">
        <CardContent>
          <IssueDetails
            issue={issue}
            timeline={timeline}
            measurements={<MeasurementList measurements={issue.measurements} />}
            media={<MediaGallery media={issue.media} urls={mediaUrls} />}
          />
        </CardContent>
      </Card>
    </article>
  );
}
