import { useTranslations } from "next-intl";
import { StatusBadge } from "@/components/status-badge";
import { getPartStatus } from "@/data/part-status";
import type { PartId } from "@/data/parts";
import { useVehicleStore } from "@/data/vehicle-store";
import { partStatusDotClasses } from "./status-display";

export function PartStatusBadge({ partId }: { partId: PartId }) {
  const t = useTranslations("parts.statuses");
  const status = useVehicleStore((data) => getPartStatus(partId, data));
  return (
    <StatusBadge label={t(status)} dotClass={partStatusDotClasses[status]} />
  );
}
