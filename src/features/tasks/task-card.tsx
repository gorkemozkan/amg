import { ArrowRight, Box, Ellipsis } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { findPart, partPath } from "@/data/parts";
import { type Task, taskStatuses } from "@/data/schema";
import { openRecordForm } from "@/features/record-forms/record-form-store";
import { cn } from "@/lib/utils";
import { CategoryBadge } from "./category-badge";
import { useMoveTask } from "./use-move-task";

/** Opens the task on click. The menu moves it without dragging. */
export function TaskCard({ task }: { task: Task }) {
  return (
    <article className="group/task relative rounded-lg border bg-card p-3 text-sm shadow-xs transition-colors hover:border-foreground/25">
      <div className="flex items-start gap-1">
        <button
          type="button"
          onClick={() => openRecordForm({ kind: "task", record: task })}
          // The whole card is the click target.
          className={cn(
            "min-w-0 flex-1 text-left font-medium leading-snug after:absolute after:inset-0 after:rounded-lg",
            task.status === "done" && "text-muted-foreground line-through",
          )}
        >
          {task.title}
        </button>
        <TaskMenu task={task} />
      </div>
      <div className="mt-2.5">
        <CategoryBadge category={task.category} />
      </div>
    </article>
  );
}

function TaskMenu({ task }: { task: Task }) {
  const t = useTranslations("tasks");
  const moveTask = useMoveTask();
  const [partId] = task.partIds;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon-xs"
          aria-label={t("actions", { title: task.title })}
          className="relative z-10 -mt-0.5 -mr-1 text-muted-foreground"
        >
          <Ellipsis />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-auto">
        {taskStatuses
          .filter((status) => status !== task.status)
          .map((status) => (
            <DropdownMenuItem
              key={status}
              onSelect={() => moveTask(task, { status })}
            >
              <ArrowRight />
              {t("moveTo", { status: t(`statuses.${status}`) })}
            </DropdownMenuItem>
          ))}
        {partId && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href={partPath(findPart(partId))}>
                <Box />
                {t("openPart")}
              </Link>
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
