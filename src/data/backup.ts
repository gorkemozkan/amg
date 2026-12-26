import { z } from "zod";
import { type VehicleData, vehicleDataSchema } from "./schema";

const BACKUP_VERSION = 1;

const backupSchema = z.object({
  version: z.literal(BACKUP_VERSION),
  exportedAt: z.iso.datetime(),
  data: vehicleDataSchema,
});

export type Backup = z.infer<typeof backupSchema>;

export function serializeBackup(data: VehicleData, exportedAt: Date): string {
  const backup: Backup = {
    version: BACKUP_VERSION,
    exportedAt: exportedAt.toISOString(),
    data: vehicleDataSchema.parse(data),
  };
  return JSON.stringify(backup, null, 2);
}

/** Returns null when the text is not a complete, valid backup. */
export function parseBackup(text: string): Backup | null {
  try {
    return backupSchema.parse(JSON.parse(text));
  } catch {
    return null;
  }
}
