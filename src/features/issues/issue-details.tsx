import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { NoteList } from "@/components/note-list";
import type { TimelineEntry } from "@/data/issue-timeline";
import type { Issue } from "@/data/schema";
import { cn } from "@/lib/utils";
import { IssueTimeline } from "./issue-timeline";

type IssueDetailsProps = {
  issue: Issue;
  timeline: TimelineEntry[];
  measurements: ReactNode;
  media: ReactNode;
};

/** The body of an issue, the same for the owner and on a shared link. */
export function IssueDetails({
  issue,
  timeline,
  measurements,
  media,
}: IssueDetailsProps) {
  const t = useTranslations();
  const hasSecondColumn =
    issue.suspects.length > 0 ||
    issue.measurements.length > 0 ||
    timeline.length > 0;

  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-x-10 gap-y-5",
        hasSecondColumn && "lg:grid-cols-2",
      )}
    >
      <div className="space-y-5">
        <TextBlock title={t("issues.symptom")} text={issue.symptom} />
        {media}
        <TextBlock title={t("issues.explanation")} text={issue.explanation} />
        <TextBlock title={t("issues.decision")} text={issue.decision} />
        <NoteList title={t("common.notes")} notes={issue.notes} />
        <NoteList
          title={t("common.openQuestions")}
          notes={issue.openQuestions}
        />
      </div>
      {hasSecondColumn && (
        <div className="space-y-5">
          <NoteList
            title={t("issues.suspectsRanked")}
            notes={issue.suspects}
            ordered
          />
          {measurements}
          <IssueTimeline entries={timeline} />
        </div>
      )}
    </div>
  );
}

function TextBlock({ title, text }: { title: string; text?: string }) {
  if (!text) return null;
  return (
    <div>
      <h3 className="font-medium">{title}</h3>
      <p className="mt-1.5 max-w-prose whitespace-pre-line text-muted-foreground">
        {text}
      </p>
    </div>
  );
}
