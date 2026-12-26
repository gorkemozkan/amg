import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import type { Task, TaskStatus } from "@/data/schema";
import { openRecordForm } from "@/features/record-forms/record-form-store";
import { cn } from "@/lib/utils";
import { TaskCard } from "./task-card";

const statusDotClasses: Record<TaskStatus, string> = {
  backlog: "bg-status-none",
  next: "bg-status-task",
  inProgress: "bg-status-issue",
  done: "bg-status-serviced",
};

type TaskColumnProps = { status: TaskStatus; tasks: Task[] };

export function TaskColumn({ status, tasks }: TaskColumnProps) {
  const t = useTranslations("tasks");
  const { setNodeRef } = useDroppable({ id: status });
  const name = t(`statuses.${status}`);

  return (
    <section
      aria-label={name}
      className="flex w-[80vw] max-w-80 shrink-0 snap-start flex-col rounded-xl bg-muted/40 sm:w-auto sm:max-w-none sm:min-w-44 sm:flex-1"
    >
      <header className="flex items-center gap-2 px-3 py-2.5 text-sm">
        <span
          aria-hidden
          className={cn("size-2 rounded-full", statusDotClasses[status])}
        />
        <h2 className="font-medium">{name}</h2>
        <span className="text-muted-foreground tabular-nums">
          {tasks.length}
        </span>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={t("addTo", { status: name })}
          className="-mr-1.5 ml-auto text-muted-foreground"
          onClick={() => openRecordForm({ kind: "task", status })}
        >
          <Plus />
        </Button>
      </header>
      <SortableContext items={tasks} strategy={verticalListSortingStrategy}>
        <ul
          ref={setNodeRef}
          className="min-h-24 flex-1 space-y-2 overflow-y-auto px-2 pb-2"
        >
          {tasks.map((task) => (
            <SortableTask key={task.id} task={task} />
          ))}
          {tasks.length === 0 && (
            <li className="rounded-lg border border-dashed px-3 py-6 text-center text-muted-foreground text-sm">
              {t("emptyColumn")}
            </li>
          )}
        </ul>
      </SortableContext>
    </section>
  );
}

function SortableTask({ task }: { task: Task }) {
  const { setNodeRef, listeners, transform, transition, isDragging } =
    useSortable({ id: task.id });

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={cn("select-none", isDragging && "opacity-30")}
      {...listeners}
    >
      <TaskCard task={task} />
    </li>
  );
}
