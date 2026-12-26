"use client";

import { useTranslations } from "next-intl";
import { StatusBadge } from "@/components/status-badge";
import { totalSpent } from "@/data/costs";
import { getUpcomingTasks } from "@/data/upcoming-tasks";
import { useVehicleStore } from "@/data/vehicle-store";
import { EditRecordButton } from "@/features/record-forms/record-form-buttons";
import { useFormat } from "@/lib/format";
import { StatCard } from "./stat-card";

export function OverviewStats() {
  const t = useTranslations("overview");
  const format = useFormat();
  const { vehicle, issues, tasks, serviceRecords } = useVehicleStore();
  const { mileage } = vehicle;
  const activeIssues = issues.filter((issue) => issue.status !== "resolved");
  const urgentIssues = activeIssues.filter(
    (issue) => issue.severity === "high",
  );
  const openTasks = tasks.filter((task) => task.status !== "done");
  const paidRecords = serviceRecords.filter((record) => record.total !== null);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        href="/service"
        label={t("mileage")}
        value={mileage ? format.km(mileage.km) : "—"}
        detail={
          mileage
            ? t("mileageAsOf", { date: format.date(mileage.date) })
            : t("mileageMissing")
        }
        badge={
          <EditRecordButton
            form={{ kind: "mileage" }}
            label={t("updateMileage")}
          />
        }
      />
      <StatCard
        href="/issues"
        label={t("activeIssue")}
        value={String(activeIssues.length)}
        detail={urgentIssues[0]?.title ?? t("noUrgent")}
        badge={
          urgentIssues.length > 0 && (
            <StatusBadge
              label={t("urgent", { count: urgentIssues.length })}
              dotClass="bg-status-critical"
            />
          )
        }
      />
      <StatCard
        href="/tasks"
        label={t("openTasks")}
        value={String(openTasks.length)}
        detail={t("tasksNext", { count: getUpcomingTasks(tasks).length })}
      />
      <StatCard
        href="/costs"
        label={t("totalSpent")}
        value={format.roundPrice(totalSpent(serviceRecords))}
        detail={t("payments", { count: paidRecords.length })}
      />
    </div>
  );
}
