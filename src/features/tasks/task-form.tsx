import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { CheckboxField } from "@/components/form/checkbox-field";
import { FormSheet } from "@/components/form/form-sheet";
import { PartsField } from "@/components/form/parts-field";
import { SelectField } from "@/components/form/select-field";
import { TextField } from "@/components/form/text-field";
import { deleteRecord, saveTask } from "@/data/actions";
import { partIds, type Task, taskSchema } from "@/data/schema";
import { requiredText } from "@/lib/form-fields";
import { taskCategoryLabels } from "./task-categories";

const taskFormSchema = z.object({
  title: requiredText,
  category: taskSchema.shape.category,
  isNext: z.boolean(),
  partIds,
});

type TaskFormProps = { task?: Task; onClose: () => void };

export function TaskForm({ task, onClose }: TaskFormProps) {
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
    toast.success("İş kaydedildi");
    onClose();
  });

  const handleDelete = () => {
    if (task) deleteRecord("tasks", task.id);
    toast.success("İş silindi");
    onClose();
  };

  return (
    <FormSheet
      title={task ? "İşi düzenle" : "İş ekle"}
      description="Yaptırmayı planladığın bakım, tamir veya alım."
      isDirty={form.formState.isDirty}
      onSubmit={handleSubmit}
      onClose={onClose}
      onDelete={task && handleDelete}
    >
      <TextField control={control} name="title" label="İş" />
      <SelectField
        control={control}
        name="category"
        label="Kategori"
        options={taskCategoryLabels}
      />
      <CheckboxField control={control} name="isNext" label="Sıradakilere al" />
      <PartsField control={control} name="partIds" label="İlgili parçalar" />
    </FormSheet>
  );
}
