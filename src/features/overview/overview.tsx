"use client";

import { Info } from "lucide-react";
import Link from "next/link";
import { EmptyNote } from "@/components/empty-note";
import { Panel } from "@/components/panel";
import { SpecList } from "@/components/spec-list";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { spentByMonth } from "@/data/costs";
import { useVehicleStore } from "@/data/vehicle-store";
import { MonthlyChart } from "@/features/costs/monthly-chart";
import { IssueRow } from "@/features/issues/issue-row";
import { EditRecordButton } from "@/features/record-forms/record-form-buttons";
import { ServiceRow } from "@/features/service/service-row";
import { TaskRow } from "@/features/tasks/task-row";
import { formatDate } from "@/lib/format";
import { OverviewStats } from "./overview-stats";
import { Welcome } from "./welcome";

const RECENT_SERVICE_COUNT = 5;

export function Overview() {
  const { vehicle, issues, tasks, serviceRecords } = useVehicleStore();
  const activeIssues = issues.filter((issue) => issue.status !== "resolved");
  const nextTasks = tasks.filter((task) => task.isNext && !task.done);

  return (
    <div className="space-y-4">
      <Welcome />
      <OverviewStats />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Panel
          title="Aktif arızalar"
          action={<AllLink href="/issues" />}
          className="lg:col-span-2"
        >
          <ul>
            {activeIssues.map((issue) => (
              <IssueRow key={issue.id} issue={issue} />
            ))}
          </ul>
          {activeIssues.length === 0 && <EmptyNote>Aktif arıza yok.</EmptyNote>}
        </Panel>
        <Panel
          title="Sıradaki işler"
          description="Listeden öne alınanlar"
          action={<AllLink href="/tasks" />}
        >
          <ul>
            {nextTasks.map((task) => (
              <TaskRow key={task.id} task={task} />
            ))}
          </ul>
          {nextTasks.length === 0 && <EmptyNote>Sırada iş yok.</EmptyNote>}
        </Panel>
        <Panel
          title="Aylık masraf"
          description="Tutarı bilinen servisler"
          action={<AllLink href="/costs" />}
          className="lg:col-span-2"
        >
          <MonthlyChart months={spentByMonth(serviceRecords)} />
        </Panel>
        <Panel title="Son servisler" action={<AllLink href="/service" />}>
          <ul>
            {serviceRecords.slice(0, RECENT_SERVICE_COUNT).map((record) => (
              <ServiceRow key={record.id} record={record} />
            ))}
          </ul>
          {serviceRecords.length === 0 && (
            <EmptyNote>Kayıtlı servis yok.</EmptyNote>
          )}
        </Panel>
      </div>

      <Panel
        title="Araç künyesi"
        description={vehicle.trim}
        action={
          <EditRecordButton
            form={{ kind: "vehicle" }}
            label="Araç künyesini düzenle"
          />
        }
      >
        <SpecList
          specs={[
            ...vehicle.specs,
            ...(vehicle.vin
              ? [{ label: "VIN", value: vehicle.vin, verified: true }]
              : []),
            ...(vehicle.purchasedOn
              ? [
                  {
                    label: "Alım",
                    value: formatDate(vehicle.purchasedOn),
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
  return (
    <Button asChild variant="outline" size="sm">
      <Link href={href}>Tümü</Link>
    </Button>
  );
}
