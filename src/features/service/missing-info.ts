import type { ServiceRecord } from "@/data/schema";

type Field = "mileage" | "place" | "total";

export function getMissingInfo(record: ServiceRecord): Field[] {
  const missing: Field[] = [];
  if (record.mileage === null) missing.push("mileage");
  if (record.place === null) missing.push("place");
  if (record.total === null) missing.push("total");
  return missing;
}
