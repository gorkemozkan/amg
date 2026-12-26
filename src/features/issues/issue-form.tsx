import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { FormSheet } from "@/components/form/form-sheet";
import { PartsField } from "@/components/form/parts-field";
import { SelectField } from "@/components/form/select-field";
import { TextField } from "@/components/form/text-field";
import { deleteRecord, saveIssue } from "@/data/actions";
import type { Issue } from "@/data/schema";
import { issueStatusLabels, severityLabels } from "./issue-display";
import {
  issueFormSchema,
  toIssue,
  toIssueFormValues,
} from "./issue-form-schema";

type IssueFormProps = { issue?: Issue; onClose: () => void };

export function IssueForm({ issue, onClose }: IssueFormProps) {
  const form = useForm({
    resolver: zodResolver(issueFormSchema),
    defaultValues: toIssueFormValues(issue),
  });
  const { control } = form;

  const handleSubmit = form.handleSubmit((values) => {
    saveIssue(toIssue(values, issue));
    toast.success("Arıza kaydedildi");
    onClose();
  });

  const handleDelete = () => {
    if (issue) deleteRecord("issues", issue.id);
    toast.success("Arıza silindi");
    onClose();
  };

  return (
    <FormSheet
      title={issue ? "Arızayı düzenle" : "Arıza ekle"}
      description="Sorun geçtiyse silme, durumunu Çözüldü yap. Geçmişte kalır."
      isDirty={form.formState.isDirty}
      onSubmit={handleSubmit}
      onClose={onClose}
      onDelete={issue && handleDelete}
    >
      <TextField control={control} name="title" label="Başlık" />
      <div className="grid gap-5 sm:grid-cols-2">
        <SelectField
          control={control}
          name="severity"
          label="Önem"
          options={severityLabels}
        />
        <SelectField
          control={control}
          name="status"
          label="Durum"
          options={issueStatusLabels}
        />
      </div>
      <TextField
        control={control}
        name="symptom"
        label="Belirti"
        description="Ne zaman, nasıl oluyor?"
        multiline
      />
      <PartsField
        control={control}
        name="partIds"
        label="İlgili parçalar"
        description="Seçtiğin parçalar kılavuzda arızalı görünür."
      />
      <TextField
        control={control}
        name="explanation"
        label="Neden önemli"
        multiline
      />
      <TextField control={control} name="decision" label="Karar" multiline />
      <TextField
        control={control}
        name="suspects"
        label="Şüpheliler"
        description="Her satıra bir tane, en güçlüsü üstte."
        multiline
      />
      <TextField
        control={control}
        name="measurements"
        label="Serviste istenecek ölçümler"
        description="Her satıra bir tane."
        multiline
      />
      <TextField
        control={control}
        name="notes"
        label="Notlar"
        description="Her satır ayrı bir not olur."
        multiline
      />
      <TextField
        control={control}
        name="openQuestions"
        label="Açık sorular"
        description="Her satır ayrı bir soru olur."
        multiline
      />
    </FormSheet>
  );
}
