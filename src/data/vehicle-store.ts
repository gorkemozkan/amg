import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { type Locale, routing } from "@/i18n/routing";
import { type VehicleData, vehicleDataSchema } from "./schema";
import { createStarterData, isUntouched } from "./starter-data";

const STORAGE_KEY = "c180-guide";

/** The only module that knows where vehicle data lives. */
export const useVehicleStore = create<VehicleData>()(
  persist(() => createStarterData(routing.defaultLocale), {
    name: STORAGE_KEY,
    version: 1,
    // The server renders the starter data; the browser loads saved data after mount.
    skipHydration: true,
    merge: (saved, current) =>
      saved === undefined ? current : vehicleDataSchema.parse(saved),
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

/**
 * Loads saved data and follows changes made in other tabs.
 * Returns a cleanup function.
 */
export function connectVehicleStorage(
  locale: Locale,
  onUnreadable: () => void,
): () => void {
  const load = async () => {
    await useVehicleStore.persist.rehydrate();
    if (useVehicleStore.persist.hasHydrated()) {
      translateStarterData(locale);
      return;
    }
    preserveUnreadableData();
    onUnreadable();
  };
  void load();

  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) void load();
  };
  window.addEventListener("storage", handleStorage);
  return () => window.removeEventListener("storage", handleStorage);
}

/** The usual figures follow the language until the owner changes them. */
function translateStarterData(locale: Locale) {
  const translated = createStarterData(locale);
  const { vehicle, ...records } = useVehicleStore.getState();
  const isTranslated = vehicle.warning === translated.vehicle.warning;
  if (!isTranslated && isUntouched({ vehicle, ...records })) {
    useVehicleStore.setState(translated, true);
  }
}

/** The next save would overwrite data we failed to read, so copy it first. */
function preserveUnreadableData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) localStorage.setItem(`${STORAGE_KEY}-unreadable`, raw);
}
