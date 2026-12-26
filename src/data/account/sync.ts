import type { VehicleData } from "@/data/schema";
import {
  applyUpdate,
  type RecordsRepository,
  type Snapshot,
  type Update,
} from "./records-repository";

type SyncEvents = {
  /** Called with the newest records once every change is saved. */
  onRecords: (data: VehicleData) => void;
  /** Called when the server cannot be reached; unsaved changes are kept. */
  onError: () => void;
};

export type Sync = ReturnType<typeof createSync>;

/** Saves changes one after another and fetches what others changed. */
export function createSync(
  repository: RecordsRepository,
  { onRecords, onError }: SyncEvents,
) {
  const pending: Update[] = [];
  let isRunning = false;
  let isStopped = false;

  /** Saves what is waiting, or only looks for news when nothing is. */
  const run = async () => {
    if (isRunning || isStopped) return;
    isRunning = true;
    try {
      let latest: Snapshot = await repository.load();
      for (let next = pending[0]; next; next = pending[0]) {
        latest = await applyUpdate(repository, next, latest);
        pending.shift();
      }
      if (!isStopped) onRecords(latest.data);
    } catch (error) {
      console.error(error);
      if (!isStopped) onError();
    } finally {
      isRunning = false;
    }
  };

  return {
    run,
    push: (update: Update) => {
      pending.push(update);
      void run();
    },
    hasUnsavedChanges: () => pending.length > 0,
    stop: () => {
      isStopped = true;
    },
  };
}
