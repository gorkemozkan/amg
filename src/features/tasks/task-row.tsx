import { useTranslations } from "next-intl";
import { Checkbox } from "@/components/ui/checkbox";
import type { Task } from "@/data/schema";
import { openRecordForm } from "@/features/record-forms/record-form-store";
import { cn } from "@/lib/utils";
import { useMoveTask } from "./use-move-task";

/** A task in a short list, outside the board. */
export function TaskRow({ task }: { task: Task }) {
  const t = useTranslations("tasks");
  const moveTask = useMoveTask();
  const isDone = task.status === "done";

  return (
    <li className="-mx-2 flex items-center gap-3 rounded-md px-2 text-sm transition-colors hover:bg-accent">
      <Checkbox
        checked={isDone}
        onCheckedChange={() =>
          moveTask(task, { status: isDone ? "backlog" : "done" })
        }
        aria-label={t("finished", { title: task.title })}
      />
      <button
        type="button"
        onClick={() => openRecordForm({ kind: "task", record: task })}
        className={cn(
          "min-h-10 min-w-0 flex-1 py-2 text-left",
          isDone && "text-muted-foreground line-through",
        )}
      >
        {task.title}
      </button>
      {task.status === "inProgress" && (
        <span className="shrink-0 text-muted-foreground text-xs">
          {t("statuses.inProgress")}
        </span>
      )}
    </li>
  );
}
