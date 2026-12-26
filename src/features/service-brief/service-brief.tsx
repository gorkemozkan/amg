"use client";

import { Square } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { EmptyNote } from "@/components/empty-note";
import { NoteList } from "@/components/note-list";
import type { Issue } from "@/data/schema";
import { getUpcomingTasks } from "@/data/upcoming-tasks";
import { useVehicleStore } from "@/data/vehicle-store";
import { useFormat } from "@/lib/format";

const RECENT_SERVICE_COUNT = 5;

/** What a mechanic needs to know, on one printable page without prices. */
export function ServiceBrief() {
  const t = useTranslations();
  const format = useFormat();
  const { vehicle, issues, tasks, serviceRecords } = useVehicleStore();
  const { mileage } = vehicle;
  const activeIssues = issues.filter((issue) => issue.status !== "resolved");
  const nextTasks = getUpcomingTasks(tasks);

  return (
    <article className="mx-auto max-w-3xl space-y-8 text-sm">
      <header>
        <h2 className="font-semibold text-xl">{vehicle.name}</h2>
        <p className="mt-1 text-muted-foreground">
          {[
            vehicle.plate,
            mileage &&
              `${format.km(mileage.km)} (${format.date(mileage.date)})`,
            vehicle.vin && `VIN ${vehicle.vin}`,
          ]
            .filter(Boolean)
            .join(" · ")}
        </p>
        <p className="mt-3 max-w-prose">{vehicle.warning}</p>
      </header>

      <BriefSection title={t("brief.complaints")}>
        {activeIssues.length === 0 && (
          <EmptyNote>{t("common.noActiveIssues")}</EmptyNote>
        )}
        <ol className="space-y-6">
          {activeIssues.map((issue, index) => (
            <BriefIssue key={issue.id} number={index + 1} issue={issue} />
          ))}
        </ol>
      </BriefSection>

      {nextTasks.length > 0 && (
        <BriefSection title={t("brief.tasks")}>
          <Checklist items={nextTasks.map((task) => task.title)} />
        </BriefSection>
      )}

      <BriefSection title={t("brief.recent")}>
        {serviceRecords.length === 0 && (
          <EmptyNote>{t("common.noServices")}</EmptyNote>
        )}
        <ul className="space-y-2">
          {serviceRecords.slice(0, RECENT_SERVICE_COUNT).map((record) => (
            <li key={record.id}>
              <span className="font-medium">{record.title}</span>
              <span className="text-muted-foreground">
                {" "}
                · {format.date(record.date)}
                {record.mileage && ` · ${format.mileage(record.mileage)}`}
              </span>
              {record.items.length > 0 && (
                <p className="text-muted-foreground">
                  {record.items.map((item) => item.name).join(", ")}
                </p>
              )}
            </li>
          ))}
        </ul>
      </BriefSection>
    </article>
  );
}

function BriefIssue({ number, issue }: { number: number; issue: Issue }) {
  const t = useTranslations();
  const pending = issue.measurements.filter(({ done }) => !done);

  return (
    <li className="break-inside-avoid space-y-3">
      <div>
        <h4 className="font-medium">
          {number}. {issue.title}
        </h4>
        <p className="mt-1 max-w-prose text-muted-foreground">
          {issue.symptom}
        </p>
      </div>
      <NoteList title={t("issues.suspects")} notes={issue.suspects} ordered />
      {pending.length > 0 && (
        <div>
          <p className="mb-2 font-medium">{t("brief.requested")}</p>
          <Checklist items={pending.map(({ name }) => name)} />
        </div>
      )}
      {issue.decision && <p className="max-w-prose">{issue.decision}</p>}
    </li>
  );
}

function BriefSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h3 className="mb-4 border-b pb-2 font-semibold text-base">{title}</h3>
      {children}
    </section>
  );
}

function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <Square
            aria-hidden
            className="mt-0.5 size-4 shrink-0 text-muted-foreground"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}
