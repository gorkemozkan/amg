"use client";

import { DndContext, DragOverlay } from "@dnd-kit/core";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { type Task, taskCategories, taskStatuses } from "@/data/schema";
import { useVehicleStore } from "@/data/vehicle-store";
import { categoryIcons } from "./category-badge";
import { findDropTarget } from "./find-drop-target";
import { TaskCard } from "./task-card";
import { TaskColumn } from "./task-column";
import { columnOf, useTaskDrag } from "./use-task-drag";

type Category = Task["category"];

// The library describes keyboard dragging in English. Every card has a menu
// that does the same, so there is nothing to announce.
const silent = {
  screenReaderInstructions: { draggable: "" },
  announcements: {
    onDragStart: () => undefined,
    onDragOver: () => undefined,
    onDragEnd: () => undefined,
    onDragCancel: () => undefined,
  },
};

export function TaskBoard() {
  const tasks = useVehicleStore((state) => state.tasks);
  const [category, setCategory] = useState<Category>();
  const { shown, activeTask, handlers } = useTaskDrag(tasks);
  const visible = shown.filter(
    (task) => !category || task.category === category,
  );

  return (
    <div className="flex h-[calc(100dvh-3.5rem)] flex-col">
      <CategoryFilter tasks={tasks} value={category} onChange={setCategory} />
      <DndContext
        id="task-board"
        collisionDetection={findDropTarget}
        accessibility={silent}
        {...handlers}
      >
        <div className="flex min-h-0 flex-1 snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-4 sm:snap-none md:px-6 md:pb-6">
          {taskStatuses.map((status) => (
            <TaskColumn
              key={status}
              status={status}
              tasks={columnOf(visible, status)}
            />
          ))}
        </div>
        <DragOverlay>
          {activeTask && (
            <div className="rotate-2 cursor-grabbing shadow-lg">
              <TaskCard task={activeTask} />
            </div>
          )}
        </DragOverlay>
      </DndContext>
    </div>
  );
}

type CategoryFilterProps = {
  tasks: Task[];
  value: Category | undefined;
  onChange: (category: Category | undefined) => void;
};

function CategoryFilter({ tasks, value, onChange }: CategoryFilterProps) {
  const t = useTranslations("tasks");
  const openTasks = tasks.filter(({ status }) => status !== "done");

  return (
    <fieldset
      aria-label={t("category")}
      className="flex shrink-0 gap-1.5 overflow-x-auto px-4 py-3 md:px-6"
    >
      {[undefined, ...taskCategories].map((category) => {
        const Icon = category && categoryIcons[category];
        const matches = openTasks.filter(
          (task) => !category || task.category === category,
        );
        return (
          <Button
            key={category ?? "all"}
            variant={category === value ? "secondary" : "ghost"}
            size="sm"
            aria-pressed={category === value}
            onClick={() => onChange(category)}
          >
            {Icon && <Icon />}
            {t(category ? `categories.${category}` : "allCategories")}
            <span className="text-muted-foreground tabular-nums">
              {matches.length}
            </span>
          </Button>
        );
      })}
    </fieldset>
  );
}
