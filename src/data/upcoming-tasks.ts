import type { Task } from "./schema";

/** What is being done now, then what comes next. */
export function getUpcomingTasks(tasks: Task[]): Task[] {
  return [
    ...tasks.filter(({ status }) => status === "inProgress"),
    ...tasks.filter(({ status }) => status === "next"),
  ];
}
