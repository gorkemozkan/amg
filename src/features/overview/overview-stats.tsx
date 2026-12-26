"use client";

import { StatusBadge } from "@/components/status-badge";
import { totalSpent } from "@/data/costs";
import { useVehicleStore } from "@/data/vehicle-store";
import { EditRecordButton } from "@/features/record-forms/record-form-buttons";
import { formatDate, formatKm, formatRoundPrice } from "@/lib/format";
import { StatCard } from "./stat-card";

export function OverviewStats() {
  const { vehicle, issues, tasks, serviceRecords } = useVehicleStore();
  const { mileage } = vehicle;
  const activeIssues = issues.filter((issue) => issue.status !== "resolved");
  const urgentIssues = activeIssues.filter(
    (issue) => issue.severity === "high",
  );
  const openTasks = tasks.filter((task) => !task.done);
  const nextTasks = openTasks.filter((task) => task.isNext);
  const paidRecords = serviceRecords.filter((record) => record.total !== null);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        href="/service"
        label="Kilometre"
        value={mileage ? formatKm(mileage.km) : "—"}
        detail={
          mileage ? `${formatDate(mileage.date)} itibarıyla` : "Henüz girilmedi"
        }
        badge={
          <EditRecordButton
            form={{ kind: "mileage" }}
            label="Kilometreyi güncelle"
          />
        }
      />
      <StatCard
        href="/issues"
        label="Aktif arıza"
        value={String(activeIssues.length)}
        detail={urgentIssues[0]?.title ?? "Öncelikli arıza yok"}
        badge={
          urgentIssues.length > 0 && (
            <StatusBadge
              label={`${urgentIssues.length} öncelikli`}
              dotClass="bg-status-critical"
            />
          )
        }
      />
      <StatCard
        href="/tasks"
        label="Yapılacak iş"
        value={String(openTasks.length)}
        detail={`${nextTasks.length} tanesi sırada`}
      />
      <StatCard
        href="/costs"
        label="Toplam masraf"
        value={formatRoundPrice(totalSpent(serviceRecords))}
        detail={`${paidRecords.length} ödeme, alımdan bu yana`}
      />
    </div>
  );
}
