import { beforeEach, expect, it, vi } from "vitest";
import { createExampleData } from "@/data/example-data";
import type { Task, VehicleData } from "@/data/schema";
import { upsertById } from "@/data/updates";
import type { RecordsRepository } from "./records-repository";
import { createSync } from "./sync";

const task = (id: string): Task => ({
  id,
  title: id,
  category: "mechanical",
  isNext: false,
  done: false,
  partIds: [],
});
const addTask = (id: string) => (data: VehicleData) => ({
  tasks: upsertById(data.tasks, task(id)),
});

/** Stands in for the database row. */
let stored: { data: VehicleData; revision: number };
let isOffline = false;
const onRecords = vi.fn();
const onError = vi.fn();

const repository: RecordsRepository = {
  load: async () => {
    if (isOffline) throw new Error("offline");
    return stored;
  },
  save: async (data, revision) => {
    if (isOffline) throw new Error("offline");
    if (revision !== stored.revision) return false;
    stored = { data, revision: revision + 1 };
    return true;
  },
};
const storedTaskIds = () => stored.data.tasks.map(({ id }) => id);

beforeEach(() => {
  stored = { data: { ...createExampleData("en"), tasks: [] }, revision: 1 };
  isOffline = false;
  vi.clearAllMocks();
  vi.spyOn(console, "error").mockImplementation(() => {});
});

it("saves changes in order and reports the result once", async () => {
  const sync = createSync(repository, { onRecords, onError });
  sync.push(addTask("first"));
  sync.push(addTask("second"));
  await vi.waitFor(() => expect(onRecords).toHaveBeenCalled());

  expect(storedTaskIds()).toEqual(["second", "first"]);
  expect(sync.hasUnsavedChanges()).toBe(false);
  expect(onRecords).toHaveBeenCalledExactlyOnceWith(stored.data);
});

it("keeps what someone else saved in between", async () => {
  const save = vi.spyOn(repository, "save").mockImplementationOnce(async () => {
    const data = { ...stored.data, ...addTask("agent")(stored.data) };
    stored = { data, revision: stored.revision + 1 };
    return false;
  });
  const sync = createSync(repository, { onRecords, onError });
  sync.push(addTask("mine"));
  await vi.waitFor(() => expect(onRecords).toHaveBeenCalled());

  expect(save).toHaveBeenCalledTimes(2);
  expect(storedTaskIds()).toEqual(["mine", "agent"]);
});

it("keeps unsaved changes while offline and saves them later", async () => {
  isOffline = true;
  const sync = createSync(repository, { onRecords, onError });
  sync.push(addTask("offline"));
  await vi.waitFor(() => expect(onError).toHaveBeenCalled());
  expect(sync.hasUnsavedChanges()).toBe(true);
  expect(onRecords).not.toHaveBeenCalled();

  isOffline = false;
  await sync.run();
  expect(storedTaskIds()).toEqual(["offline"]);
});

it("ignores answers that arrive after signing out", async () => {
  const sync = createSync(repository, { onRecords, onError });
  const running = sync.run();
  sync.stop();
  await running;
  expect(onRecords).not.toHaveBeenCalled();
});
