"use client";

import { Info } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { EmptyNote } from "@/components/empty-note";
import { Panel } from "@/components/panel";
import { SpecList } from "@/components/spec-list";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { spentByMonth } from "@/data/costs";
import { getUpcomingTasks } from "@/data/upcoming-tasks";
import { useVehicleStore } from "@/data/vehicle-store";
import { MonthlyChart } from "@/features/costs/monthly-chart";
import { IssueRow } from "@/features/issues/issue-row";
import { EditRecordButton } from "@/features/record-forms/record-form-buttons";
import { ServiceRow } from "@/features/service/service-row";
import { TaskRow } from "@/features/tasks/task-row";
import { useFormat } from "@/lib/format";
import { OverviewStats } from "./overview-stats";
import { Welcome } from "./welcome";

const RECENT_SERVICE_COUNT = 5;

export function Overview() {
  const t = useTranslations();
  const format = useFormat();
  const { vehicle, issues, tasks, serviceRecords } = useVehicleStore();
  const activeIssues = issues.filter((issue) => issue.status !== "resolved");
  const nextTasks = getUpcomingTasks(tasks);

  return (
    <div className="space-y-4">
      <Welcome />
      <OverviewStats />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Panel
          title={t("overview.activeIssues")}
          action={<AllLink href="/issues" />}
          className="lg:col-span-2"
        >
          <ul>
            {activeIssues.map((issue) => (
              <IssueRow key={issue.id} issue={issue} />
            ))}
          </ul>
          {activeIssues.length === 0 && (
            <EmptyNote>{t("common.noActiveIssues")}</EmptyNote>
          )}
        </Panel>
        <Panel
          title={t("overview.nextTasks")}
          description={t("overview.nextTasksHint")}
          action={<AllLink href="/tasks" />}
        >
          <ul>
            {nextTasks.map((task) => (
              <TaskRow key={task.id} task={task} />
            ))}
          </ul>
          {nextTasks.length === 0 && (
            <EmptyNote>{t("overview.noNextTasks")}</EmptyNote>
          )}
        </Panel>
        <Panel
          title={t("overview.monthlyCosts")}
          description={t("overview.monthlyCostsHint")}
          action={<AllLink href="/costs" />}
          className="lg:col-span-2"
        >
          <MonthlyChart months={spentByMonth(serviceRecords)} />
        </Panel>
        <Panel
          title={t("overview.recentServices")}
          action={<AllLink href="/service" />}
        >
          <ul>
            {serviceRecords.slice(0, RECENT_SERVICE_COUNT).map((record) => (
              <ServiceRow key={record.id} record={record} />
            ))}
          </ul>
          {serviceRecords.length === 0 && (
            <EmptyNote>{t("common.noServices")}</EmptyNote>
          )}
        </Panel>
      </div>

      <Panel
        title={t("overview.vehicleDetails")}
        description={vehicle.trim}
        action={
          <EditRecordButton
            form={{ kind: "vehicle" }}
            label={t("overview.editVehicle")}
          />
        }
      >
        <SpecList
          specs={[
            ...vehicle.specs,
            ...(vehicle.vin
              ? [
                  {
                    label: t("overview.vin"),
                    value: vehicle.vin,
                    verified: true,
                  },
                ]
              : []),
            ...(vehicle.purchasedOn
              ? [
                  {
                    label: t("overview.purchased"),
                    value: format.date(vehicle.purchasedOn),
                    verified: true,
                  },
                ]
              : []),
          ]}
        />
      </Panel>

      {vehicle.warning && (
        <Alert>
          <Info />
          <AlertDescription>{vehicle.warning}</AlertDescription>
        </Alert>
      )}
    </div>
  );
}

function AllLink({ href }: { href: string }) {
  const t = useTranslations("common");
  return (
    <Button asChild variant="outline" size="sm">
      <Link href={href}>{t("all")}</Link>
    </Button>
  );
}
