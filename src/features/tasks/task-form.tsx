import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { CheckboxField } from "@/components/form/checkbox-field";
import { FormSheet } from "@/components/form/form-sheet";
import { PartsField } from "@/components/form/parts-field";
import { SelectField } from "@/components/form/select-field";
import { TextField } from "@/components/form/text-field";
import { deleteRecord, saveTask } from "@/data/actions";
import { partIds, type Task, taskCategories } from "@/data/schema";
import { requiredText } from "@/lib/form-fields";

const taskFormSchema = z.object({
  title: requiredText,
  category: z.enum(taskCategories),
  isNext: z.boolean(),
  partIds,
});

type TaskFormProps = { task?: Task; onClose: () => void };

export function TaskForm({ task, onClose }: TaskFormProps) {
  const t = useTranslations();
  const form = useForm({
    resolver: zodResolver(taskFormSchema),
    defaultValues: {
      title: task?.title ?? "",
      category: task?.category ?? "mechanical",
      isNext: task?.isNext ?? false,
      partIds: task?.partIds ?? [],
    },
  });
  const { control } = form;

  const handleSubmit = form.handleSubmit((values) => {
    saveTask({
      ...values,
      id: task?.id ?? crypto.randomUUID(),
      done: task?.done ?? false,
    });
    toast.success(t("tasks.saved"));
    onClose();
  });

  const handleDelete = () => {
    if (task) deleteRecord("tasks", task.id);
    toast.success(t("tasks.deleted"));
    onClose();
  };

  return (
    <FormSheet
      title={t(task ? "tasks.edit" : "tasks.add")}
      description={t("tasks.formHint")}
      isDirty={form.formState.isDirty}
      onSubmit={handleSubmit}
      onClose={onClose}
      onDelete={task && handleDelete}
    >
      <TextField control={control} name="title" label={t("tasks.title")} />
      <SelectField
        control={control}
        name="category"
        label={t("tasks.category")}
        options={Object.fromEntries(
          taskCategories.map((id) => [id, t(`tasks.categories.${id}`)]),
        )}
      />
      <CheckboxField
        control={control}
        name="isNext"
        label={t("tasks.moveNext")}
      />
      <PartsField
        control={control}
        name="partIds"
        label={t("common.relatedParts")}
      />
    </FormSheet>
  );
}
