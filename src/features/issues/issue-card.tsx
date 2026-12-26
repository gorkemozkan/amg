import { Share2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAccount } from "@/data/account/account";
import { updateIssue } from "@/data/actions";
import { getIssueTimeline } from "@/data/issue-timeline";
import type { Issue } from "@/data/schema";
import { useVehicleStore } from "@/data/vehicle-store";
import { PartLinks } from "@/features/parts/part-links";
import { EditRecordButton } from "@/features/record-forms/record-form-buttons";
import { IssueBadges } from "./issue-badges";
import { IssueDetails } from "./issue-details";
import { MeasurementList } from "./measurement-list";
import { MediaEditor } from "./media-editor";
import { ShareDialog } from "./share-dialog";

export function IssueCard({ issue }: { issue: Issue }) {
  const t = useTranslations();
  const { account } = useAccount();
  const serviceRecords = useVehicleStore((data) => data.serviceRecords);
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
    <Card id={issue.id} className="scroll-mt-20 target:ring-foreground/40">
      <CardHeader>
        <CardTitle>
          <h2>{issue.title}</h2>
        </CardTitle>
        <div className="mt-1.5">
          <PartLinks partIds={issue.partIds} />
        </div>
        <CardAction className="flex items-center gap-1.5">
          <IssueBadges issue={issue} />
          <EditRecordButton
            form={{ kind: "issue", record: issue }}
            label={t("common.editRecord", { title: issue.title })}
          />
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-5">
        <IssueDetails
          issue={issue}
          timeline={getIssueTimeline(issue, serviceRecords)}
          measurements={
            <MeasurementList
              measurements={issue.measurements}
              onToggle={toggleMeasurement}
            />
          }
          media={account && <MediaEditor issue={issue} />}
        />
        {account && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsSharing(true)}
          >
            <Share2 />
            {t("share.button")}
          </Button>
        )}
        {isSharing && (
          <ShareDialog issue={issue} onClose={() => setIsSharing(false)} />
        )}
      </CardContent>
    </Card>
  );
}
