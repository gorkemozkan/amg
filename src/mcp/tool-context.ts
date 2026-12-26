import type { SupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";
import {
  applyUpdate,
  type RecordsRepository,
  type Update,
} from "@/data/account/records-repository";
import type { VehicleData } from "@/data/schema";

/** What the tools of one signed-in agent work with. */
export type ToolContext = {
  owner: string;
  supabase: SupabaseClient;
  repository: RecordsRepository;
  /** Where the app is hosted, for links. */
  origin: string;
};

export async function loadRecords({
  repository,
}: ToolContext): Promise<VehicleData> {
  return (await repository.load()).data;
}

export async function saveRecords(
  { repository }: ToolContext,
  update: Update,
): Promise<VehicleData> {
  return (await applyUpdate(repository, update)).data;
}

export function findOrThrow<T extends { id: string }>(
  records: T[],
  id: string,
): T {
  const record = records.find((candidate) => candidate.id === id);
  if (!record) throw new Error(`There is no record with the id "${id}".`);
  return record;
}

export function respond(value: unknown) {
  const text = typeof value === "string" ? value : JSON.stringify(value);
  return { content: [{ type: "text" as const, text }] };
}

/** Parses with a message that tells the agent what to correct. */
export function parseOrExplain<Schema extends z.ZodType>(
  schema: Schema,
  value: unknown,
): z.output<Schema> {
  const result = schema.safeParse(value);
  if (!result.success) throw new Error(z.prettifyError(result.error));
  return result.data;
}
