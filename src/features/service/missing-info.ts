import type { ServiceRecord } from "@/data/schema";

export function getMissingInfo(record: ServiceRecord): string[] {
  const missing: string[] = [];
  if (record.mileage === null) missing.push("km");
  if (record.place === null) missing.push("yer");
  if (record.total === null) missing.push("tutar");
  return missing;
}
