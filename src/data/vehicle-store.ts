import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { type Locale, routing } from "@/i18n/routing";
import { type VehicleData, vehicleDataSchema } from "./schema";
import { createStarterData, isUntouched } from "./starter-data";

/**
 * Records that belong to this browser, and a copy of the account's records
 * while signed in. They never mix, so signing out brings the first ones back.
 */
const storageKeys = {
  // From before the app was called Forged. A new key would hide saved records.
  browser: "c180-guide",
  account: "c180-guide-account",
};

/** What the screens read. Change it through `actions.ts`. */
export const useVehicleStore = create<VehicleData>()(
  persist(() => createStarterData(routing.defaultLocale), {
    name: storageKeys.browser,
    version: 1,
    // The server renders the starter data; the browser loads saved data after mount.
    skipHydration: true,
    merge: (saved) =>
      saved === undefined
        ? createStarterData(routing.defaultLocale)
        : vehicleDataSchema.parse(saved),
  }),
);

/** False on the server and until the browser has looked for saved data. */
export function useIsStorageLoaded(): boolean {
  return useSyncExternalStore(
    (onChange) => useVehicleStore.persist.onFinishHydration(onChange),
    () => useVehicleStore.persist.hasHydrated(),
    () => false,
  );
}

type StorageEvents = { locale: Locale; onUnreadable: () => void };

async function loadStorage({ locale, onUnreadable }: StorageEvents) {
  await useVehicleStore.persist.rehydrate();
  if (useVehicleStore.persist.hasHydrated()) {
    translateStarterData(locale);
  } else {
    preserveUnreadableData();
    onUnreadable();
  }
}

/**
 * Loads saved data and follows changes made in other tabs.
 * Returns a cleanup function.
 */
export function connectVehicleStorage(events: StorageEvents): () => void {
  void loadStorage(events);

  const handleStorage = (event: StorageEvent) => {
    const isCurrent = event.key === useVehicleStore.persist.getOptions().name;
    if (isCurrent && event.newValue) void loadStorage(events);
  };
  window.addEventListener("storage", handleStorage);
  return () => window.removeEventListener("storage", handleStorage);
}

/** Shows the account's records, at first the copy from the last visit. */
export async function openAccountStorage() {
  useVehicleStore.persist.setOptions({ name: storageKeys.account });
  if (localStorage.getItem(storageKeys.account)) {
    await useVehicleStore.persist.rehydrate();
  }
}

/** Forgets the account's records on this device and shows the browser's own. */
export async function closeAccountStorage(events: StorageEvents) {
  useVehicleStore.persist.setOptions({ name: storageKeys.browser });
  localStorage.removeItem(storageKeys.account);
  await loadStorage(events);
}

/** The usual figures follow the language until the owner changes them. */
function translateStarterData(locale: Locale) {
  const translated = createStarterData(locale);
  const data = useVehicleStore.getState();
  const isTranslated = data.vehicle.warning === translated.vehicle.warning;
  if (!isTranslated && isUntouched(data)) {
    useVehicleStore.setState(translated, true);
  }
}

/** The next save would overwrite data we failed to read, so copy it first. */
function preserveUnreadableData() {
  const { name } = useVehicleStore.persist.getOptions();
  const raw = name && localStorage.getItem(name);
  if (raw) localStorage.setItem(`${name}-unreadable`, raw);
}
