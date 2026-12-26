import type { User } from "@supabase/supabase-js";
import { create } from "zustand";
import { createStarterData, hasRecords } from "@/data/starter-data";
import {
  closeAccountStorage,
  openAccountStorage,
  useVehicleStore,
} from "@/data/vehicle-store";
import type { Locale } from "@/i18n/routing";
import { supabase } from "@/lib/supabase/browser";
import { createRecordsRepository, type Update } from "./records-repository";
import { createSync, type Sync } from "./sync";

type Account = { id: string; email: string };

/** Null while signed out, when the records stay in this browser. */
export const useAccount = create<{ account: Account | null }>(() => ({
  account: null,
}));

let sync: Sync | null = null;

/** Every change to the records goes through here. */
export function updateRecords(update: Update) {
  useVehicleStore.setState(update);
  sync?.push(update);
}

/** For work that only makes sense while signed in. */
export function requireAccount() {
  const { account } = useAccount.getState();
  if (!supabase || !account) throw new Error("Not signed in");
  return { supabase, owner: account.id };
}

/** Tries again to save what could not be saved, and fetches the newest. */
export function syncRecords() {
  void sync?.run();
}

type AccountEvents = {
  locale: Locale;
  /** The account was empty, so it received the records of this browser. */
  onRecordsMoved: () => void;
  onSyncError: () => void;
  onUnreadable: () => void;
};

/** Follows sign-in and sign-out. Returns a cleanup function. */
export function connectAccount(events: AccountEvents): () => void {
  if (!supabase) return () => {};

  const { data } = supabase.auth.onAuthStateChange((_event, session) => {
    // Supabase must finish this callback before it answers other requests.
    setTimeout(() => void followUser(session?.user ?? null, events));
  });

  const refresh = () => {
    if (document.visibilityState === "visible") syncRecords();
  };
  const warnAboutUnsaved = (event: BeforeUnloadEvent) => {
    if (sync?.hasUnsavedChanges()) event.preventDefault();
  };
  document.addEventListener("visibilitychange", refresh);
  window.addEventListener("online", refresh);
  window.addEventListener("beforeunload", warnAboutUnsaved);

  return () => {
    data.subscription.unsubscribe();
    document.removeEventListener("visibilitychange", refresh);
    window.removeEventListener("online", refresh);
    window.removeEventListener("beforeunload", warnAboutUnsaved);
  };
}

async function followUser(user: User | null, events: AccountEvents) {
  if (user?.id === useAccount.getState().account?.id) return;

  if (useAccount.getState().account) await closeAccount(events);
  if (user) await openAccount(user, events);
}

async function closeAccount(events: AccountEvents) {
  sync?.stop();
  sync = null;
  useAccount.setState({ account: null });
  await closeAccountStorage(events);
}

async function openAccount(user: User, events: AccountEvents) {
  if (!supabase) return;
  const browserData = useVehicleStore.getState();
  const createInitialData = () => {
    if (!hasRecords(browserData)) return createStarterData(events.locale);
    events.onRecordsMoved();
    return browserData;
  };

  useAccount.setState({ account: { id: user.id, email: user.email ?? "" } });
  sync = createSync(
    createRecordsRepository(supabase, user.id, createInitialData),
    {
      onRecords: (data) => useVehicleStore.setState(data, true),
      onError: events.onSyncError,
    },
  );
  await openAccountStorage();
  syncRecords();
}
