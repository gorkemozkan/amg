import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { NoteList } from "@/components/note-list";
import { Card, CardContent } from "@/components/ui/card";
import type { TimelineEntry } from "@/data/issue-timeline";
import type { Issue } from "@/data/schema";
import { IssueTimeline } from "./issue-timeline";

type IssueDetailsProps = {
  issue: Issue;
  timeline: TimelineEntry[];
  media: ReactNode;
  /** What stands beside the text on wide screens. */
  sidebar: ReactNode;
  /** Goes below the timeline, for adding to it. */
  composer?: ReactNode;
};

/** The body of an issue, the same for the owner and on a shared link. */
export function IssueDetails({
  issue,
  timeline,
  media,
  sidebar,
  composer,
}: IssueDetailsProps) {
  const t = useTranslations();

  return (
    <div className="grid grid-cols-1 gap-x-8 gap-y-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
      <div className="space-y-6">
        <Card>
          <CardContent className="space-y-6">
            <TextBlock title={t("issues.symptom")} text={issue.symptom} />
            {media}
            <TextBlock
              title={t("issues.explanation")}
              text={issue.explanation}
            />
            <TextBlock title={t("issues.decision")} text={issue.decision} />
            <NoteList
              title={t("issues.suspectsRanked")}
              notes={issue.suspects}
              ordered
            />
            <NoteList title={t("common.notes")} notes={issue.notes} />
            <NoteList
              title={t("common.openQuestions")}
              notes={issue.openQuestions}
            />
          </CardContent>
        </Card>
        <IssueTimeline entries={timeline} />
        {composer}
      </div>
      <aside className="divide-y text-sm max-lg:border-t lg:-mt-4">
        {sidebar}
      </aside>
    </div>
  );
}

type SidebarSectionProps = { title: string; children: ReactNode };

export function SidebarSection({ title, children }: SidebarSectionProps) {
  return (
    <section className="space-y-2 py-4">
      <h2 className="font-medium text-muted-foreground text-xs">{title}</h2>
      {children}
    </section>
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
