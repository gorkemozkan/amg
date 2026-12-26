import type { ServiceRecord } from "@/data/schema";
import { formatKm } from "@/lib/format";

export function formatMileage(
  mileage: NonNullable<ServiceRecord["mileage"]>,
): string {
  return `${mileage.approximate ? "~" : ""}${formatKm(mileage.km)}`;
}
