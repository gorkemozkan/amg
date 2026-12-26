import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { FormSheet } from "@/components/form/form-sheet";
import { PartsField } from "@/components/form/parts-field";
import { SelectField } from "@/components/form/select-field";
import { TextField } from "@/components/form/text-field";
import { deleteMediaFiles } from "@/data/account/issue-media";
import { deleteRecord, saveIssue } from "@/data/actions";
import type { Issue } from "@/data/schema";
import { IssueEventFields } from "./issue-event-fields";
import {
  issueFormSchema,
  toIssue,
  toIssueFormValues,
} from "./issue-form-schema";

type IssueFormProps = { issue?: Issue; onClose: () => void };

export function IssueForm({ issue, onClose }: IssueFormProps) {
  const t = useTranslations();
  const router = useRouter();
  const form = useForm({
    resolver: zodResolver(issueFormSchema),
    defaultValues: toIssueFormValues(issue),
  });
  const { control } = form;

  const handleSubmit = form.handleSubmit((values) => {
    saveIssue(toIssue(values, issue));
    toast.success(t("issues.saved"));
    onClose();
  });

  const handleDelete = () => {
    if (issue) {
      deleteRecord("issues", issue.id);
      void deleteMediaFiles(issue.media);
      router.push("/issues"); // The issue's own page is gone.
    }
    toast.success(t("issues.deleted"));
    onClose();
  };

  return (
    <FormSheet
      title={t(issue ? "issues.edit" : "issues.add")}
      description={t("issues.formHint")}
      isDirty={form.formState.isDirty}
      onSubmit={handleSubmit}
      onClose={onClose}
      onDelete={issue && handleDelete}
    >
      <TextField control={control} name="title" label={t("issues.title")} />
      <div className="grid gap-5 sm:grid-cols-2">
        <SelectField
          control={control}
          name="severity"
          label={t("issues.severity")}
          options={{
            high: t("issues.severities.high"),
            medium: t("issues.severities.medium"),
            low: t("issues.severities.low"),
          }}
        />
        <SelectField
          control={control}
          name="status"
          label={t("issues.status")}
          options={{
            open: t("issues.statuses.open"),
            monitoring: t("issues.statuses.monitoring"),
            resolved: t("issues.statuses.resolved"),
          }}
        />
      </div>
      <TextField
        control={control}
        name="symptom"
        label={t("issues.symptom")}
        description={t("issues.symptomHint")}
        multiline
      />
      <IssueEventFields control={control} />
      <PartsField
        control={control}
        name="partIds"
        label={t("common.relatedParts")}
        description={t("issues.partsHint")}
      />
      <TextField
        control={control}
        name="explanation"
        label={t("issues.explanation")}
        multiline
      />
      <TextField
        control={control}
        name="decision"
        label={t("issues.decision")}
        multiline
      />
      <TextField
        control={control}
        name="suspects"
        label={t("issues.suspects")}
        description={t("issues.suspectsHint")}
        multiline
      />
      <TextField
        control={control}
        name="measurements"
        label={t("issues.measurements")}
        description={t("form.onePerLine")}
        multiline
      />
      <TextField
        control={control}
        name="notes"
        label={t("common.notes")}
        description={t("form.notePerLine")}
        multiline
      />
      <TextField
        control={control}
        name="openQuestions"
        label={t("common.openQuestions")}
        description={t("form.questionPerLine")}
        multiline
      />
    </FormSheet>
  );
}
