"use client";

import { useTranslations } from "next-intl";
import { Panel } from "@/components/panel";
import { SpecList } from "@/components/spec-list";
import type { Part, PartId } from "@/data/parts";
import { useVehicleStore } from "@/data/vehicle-store";
import { PriceNoteTable } from "@/features/costs/price-note-table";
import { IssueRow } from "@/features/issues/issue-row";
import { ServiceRow } from "@/features/service/service-row";
import { TaskRow } from "@/features/tasks/task-row";
import { useText } from "@/i18n/text";
import { EnglishName } from "./english-name";
import { PartStatusBadge } from "./part-status-badge";

export function PartDetail({ part }: { part: Part }) {
  const t = useTranslations();
  const text = useText();
  const data = useVehicleStore();

  const isLinked = (record: { partIds: PartId[] }) =>
    record.partIds.includes(part.id);
  const issues = data.issues.filter(isLinked);
  const tasks = data.tasks.filter(isLinked);
  const serviceRecords = data.serviceRecords.filter(isLinked);
  const priceNotes = data.priceNotes.filter(isLinked);

  return (
    <article className="space-y-4">
      <header className="flex flex-wrap items-start justify-between gap-3 pb-2">
        <div>
          <h2 className="font-semibold text-2xl tracking-tight">
            {text(part.name)}
          </h2>
          <EnglishName name={part.name} className="text-sm" />
        </div>
        <PartStatusBadge partId={part.id} />
      </header>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
        <div className="space-y-4">
          <Panel title={t("parts.purpose")}>
            <p className="text-muted-foreground">{text(part.description)}</p>
          </Panel>
          {part.failureSigns && (
            <Panel title={t("parts.failure")}>
              <p className="text-muted-foreground">{text(part.failureSigns)}</p>
            </Panel>
          )}
          {part.specs && (
            <Panel title={t("parts.specs")}>
              <SpecList specs={part.specs} />
            </Panel>
          )}
        </div>
        <div className="space-y-4">
          {issues.length > 0 && (
            <Panel title={t("nav.issues")}>
              <ul>
                {issues.map((issue) => (
                  <IssueRow key={issue.id} issue={issue} />
                ))}
              </ul>
            </Panel>
          )}
          {tasks.length > 0 && (
            <Panel title={t("nav.tasks")}>
              <ul>
                {tasks.map((task) => (
                  <TaskRow key={task.id} task={task} />
                ))}
              </ul>
            </Panel>
          )}
          <Panel title={t("parts.history")}>
            {serviceRecords.length > 0 ? (
              <ul>
                {serviceRecords.map((record) => (
                  <ServiceRow key={record.id} record={record} />
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground">{t("parts.noHistory")}</p>
            )}
          </Panel>
          {priceNotes.length > 0 && (
            <Panel title={t("parts.priceNotes")}>
              <PriceNoteTable notes={priceNotes} />
            </Panel>
          )}
        </div>
      </div>
    </article>
  );
}
