import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { FormSheet } from "@/components/form/form-sheet";
import { PartsField } from "@/components/form/parts-field";
import { SelectField } from "@/components/form/select-field";
import { TextField } from "@/components/form/text-field";
import { deleteRecord, saveTask } from "@/data/actions";
import {
  partIds,
  type Task,
  type TaskStatus,
  taskCategories,
  taskStatuses,
} from "@/data/schema";
import { requiredText } from "@/lib/form-fields";

const taskFormSchema = z.object({
  title: requiredText,
  category: z.enum(taskCategories),
  status: z.enum(taskStatuses),
  partIds,
});

type TaskFormProps = {
  task?: Task;
  /** The column a new task starts in. */
  status?: TaskStatus;
  onClose: () => void;
};

export function TaskForm({ task, status = "backlog", onClose }: TaskFormProps) {
  const t = useTranslations();
  const form = useForm({
    resolver: zodResolver(taskFormSchema),
    defaultValues: {
      title: task?.title ?? "",
      category: task?.category ?? "mechanical",
      status: task?.status ?? status,
      partIds: task?.partIds ?? [],
    },
  });
  const { control } = form;

  const handleSubmit = form.handleSubmit((values) => {
    saveTask({ ...values, id: task?.id ?? crypto.randomUUID() });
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
      <div className="grid gap-5 sm:grid-cols-2">
        <SelectField
          control={control}
          name="status"
          label={t("tasks.status")}
          options={Object.fromEntries(
            taskStatuses.map((id) => [id, t(`tasks.statuses.${id}`)]),
          )}
        />
        <SelectField
          control={control}
          name="category"
          label={t("tasks.category")}
          options={Object.fromEntries(
            taskCategories.map((id) => [id, t(`tasks.categories.${id}`)]),
          )}
        />
      </div>
      <PartsField
        control={control}
        name="partIds"
        label={t("common.relatedParts")}
      />
    </FormSheet>
  );
}
