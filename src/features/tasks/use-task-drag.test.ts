import { expect, it } from "vitest";
import type { Task } from "@/data/schema";
import { moveTask } from "@/data/updates";
import { columnOf, placeAfterDrop } from "./use-task-drag";

const tasks = ["a", "b", "c", "d"].map(
  (id): Task => ({
    id,
    title: id,
    category: "mechanical",
    status: id === "d" ? "done" : "next",
    partIds: [],
  }),
);

it.each([
  ["a", "c", "bca"],
  ["a", "b", "bac"],
  ["c", "a", "cab"],
  ["b", "b", "abc"],
  ["b", "next", "abc"],
])("dropping %s on %s gives %s", (id, overId, order) => {
  const moved = moveTask(tasks, id, placeAfterDrop(tasks, id, overId));
  const column = columnOf(moved, "next").map((task) => task.id);
  expect(column.join("")).toBe(order);
});
