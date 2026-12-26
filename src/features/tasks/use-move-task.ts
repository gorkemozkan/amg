import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { placeTask } from "@/data/actions";
import type { Task } from "@/data/schema";
import type { TaskPlace } from "@/data/updates";
import { useVehicleStore } from "@/data/vehicle-store";
import { openRecordForm } from "@/features/record-forms/record-form-store";

/** Moves a task and, once it is done, offers to record it as a service. */
export function useMoveTask() {
  const t = useTranslations("tasks");

  return (task: Task, place: TaskPlace) => {
    const oldPlace = placeOf(task);
    placeTask(task.id, place);
    if (place.status !== "done" || task.status === "done") return;

    toast.success(t("finishedToast"), {
      description: task.title,
      action: { label: t("recordService"), onClick: () => recordService(task) },
      cancel: {
        label: t("undo"),
        onClick: () => placeTask(task.id, oldPlace),
      },
    });
  };
}

function placeOf({ id, status }: Task): TaskPlace {
  const { tasks } = useVehicleStore.getState();
  const column = tasks.filter((task) => task.status === status);
  const index = column.findIndex((task) => task.id === id);
  return { status, beforeId: column[index + 1]?.id };
}

function recordService({ title, partIds }: Task) {
  openRecordForm({
    kind: "service",
    draft: { title, partIds, items: [{ name: title }] },
  });
}
