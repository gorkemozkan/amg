import { NoteList } from "@/components/note-list";
import { StatusBadge } from "@/components/status-badge";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Issue } from "@/data/schema";
import { PartLinks } from "@/features/parts/part-links";
import { EditRecordButton } from "@/features/record-forms/record-form-buttons";
import { cn } from "@/lib/utils";
import {
  issueStatusLabels,
  severityDotClasses,
  severityLabels,
} from "./issue-display";
import { MeasurementList } from "./measurement-list";

export function IssueCard({ issue }: { issue: Issue }) {
  const hasDiagnosis =
    issue.suspects.length > 0 || issue.measurements.length > 0;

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
          <StatusBadge
            label={severityLabels[issue.severity]}
            dotClass={severityDotClasses[issue.severity]}
          />
          <Badge variant="secondary">{issueStatusLabels[issue.status]}</Badge>
          <EditRecordButton
            form={{ kind: "issue", record: issue }}
            label={`Düzenle: ${issue.title}`}
          />
        </CardAction>
      </CardHeader>
      <CardContent
        className={cn(
          "grid grid-cols-1 gap-x-10 gap-y-5",
          hasDiagnosis && "lg:grid-cols-2",
        )}
      >
        <div className="space-y-5">
          <TextBlock title="Belirti" text={issue.symptom} />
          <TextBlock title="Neden önemli" text={issue.explanation} />
          <TextBlock title="Karar" text={issue.decision} />
          <NoteList title="Notlar" notes={issue.notes} />
          <NoteList title="Açık sorular" notes={issue.openQuestions} />
        </div>
        {hasDiagnosis && (
          <div className="space-y-5">
            <NoteList
              title="Şüpheliler, öncelik sırasıyla"
              notes={issue.suspects}
              ordered
            />
            <MeasurementList issue={issue} />
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function TextBlock({ title, text }: { title: string; text?: string }) {
  if (!text) return null;
  return (
    <div>
      <h3 className="font-medium">{title}</h3>
      <p className="mt-1.5 max-w-prose text-muted-foreground">{text}</p>
    </div>
  );
}
