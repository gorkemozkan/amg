import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import { type VehicleData, vehicleDataSchema } from "@/data/schema";

const snapshotSchema = z.object({
  data: vehicleDataSchema,
  revision: z.number(),
});

export type Snapshot = z.infer<typeof snapshotSchema>;
export type Update = (data: VehicleData) => Partial<VehicleData>;

export type RecordsRepository = {
  load: () => Promise<Snapshot>;
  /** False when someone else saved after the given revision. */
  save: (data: VehicleData, revision: number) => Promise<boolean>;
};

/** The owner's records in Supabase, created from `initialData` on first use. */
export function createRecordsRepository(
  supabase: SupabaseClient,
  owner: string,
  initialData: () => VehicleData,
): RecordsRepository {
  const vehicles = () => supabase.from("vehicles");

  const find = async () => {
    const { data } = await vehicles()
      .select("data, revision")
      .eq("owner", owner)
      .maybeSingle()
      .throwOnError();
    return data && snapshotSchema.parse(data);
  };

  return {
    load: async () => {
      const existing = await find();
      if (existing) return existing;
      await vehicles()
        .upsert({ owner, data: initialData() }, { ignoreDuplicates: true })
        .throwOnError();
      return snapshotSchema.parse(await find());
    },
    save: async (data, revision) => {
      const { data: saved } = await vehicles()
        .update({
          data,
          revision: revision + 1,
          updated_at: new Date().toISOString(),
        })
        .eq("owner", owner)
        .eq("revision", revision)
        .select("revision")
        .throwOnError();
      return saved.length > 0;
    },
  };
}

const MAX_ATTEMPTS = 5;

/**
 * Saves a change on top of the newest records. When another device or an agent
 * saved in between, the change is applied again to what they saved.
 */
export async function applyUpdate(
  repository: RecordsRepository,
  update: Update,
  known: Snapshot | null = null,
): Promise<Snapshot> {
  let latest = known;
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    latest ??= await repository.load();
    const data = vehicleDataSchema.parse({
      ...latest.data,
      ...update(latest.data),
    });
    if (await repository.save(data, latest.revision)) {
      return { data, revision: latest.revision + 1 };
    }
    latest = null;
  }
  throw new Error("The records kept changing while saving. Try again.");
}
