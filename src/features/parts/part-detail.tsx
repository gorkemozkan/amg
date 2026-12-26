"use client";

import { Panel } from "@/components/panel";
import { SpecList } from "@/components/spec-list";
import { StatusBadge } from "@/components/status-badge";
import { getPartStatus } from "@/data/part-status";
import type { Part, PartId } from "@/data/parts";
import { useVehicleStore } from "@/data/vehicle-store";
import { PriceNoteTable } from "@/features/costs/price-note-table";
import { IssueRow } from "@/features/issues/issue-row";
import { ServiceRow } from "@/features/service/service-row";
import { TaskRow } from "@/features/tasks/task-row";
import { partStatusDisplay } from "./status-display";

export function PartDetail({ part }: { part: Part }) {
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
          <h2 className="font-semibold text-2xl tracking-tight">{part.name}</h2>
          <p lang="en" className="text-muted-foreground text-sm">
            {part.nameEn}
          </p>
        </div>
        <StatusBadge {...partStatusDisplay[getPartStatus(part.id, data)]} />
      </header>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
        <Panel title="Ne işe yarar">
          <p className="text-muted-foreground">{part.description}</p>
        </Panel>
        {part.failureSigns && (
          <Panel title="Bozulunca ne olur">
            <p className="text-muted-foreground">{part.failureSigns}</p>
          </Panel>
        )}
      </div>

      {part.specs && (
        <Panel title="Teknik değerler">
          <SpecList specs={part.specs} />
        </Panel>
      )}

      {issues.length > 0 && (
        <Panel title="Arızalar">
          <ul>
            {issues.map((issue) => (
              <IssueRow key={issue.id} issue={issue} />
            ))}
          </ul>
        </Panel>
      )}

      {tasks.length > 0 && (
        <Panel title="Yapılacaklar">
          <ul>
            {tasks.map((task) => (
              <TaskRow key={task.id} task={task} />
            ))}
          </ul>
        </Panel>
      )}

      <Panel title="Bu araçtaki geçmişi">
        {serviceRecords.length > 0 ? (
          <ul>
            {serviceRecords.map((record) => (
              <ServiceRow key={record.id} record={record} />
            ))}
          </ul>
        ) : (
          <p className="text-muted-foreground">
            Bu parça için servis kaydı yok.
          </p>
        )}
      </Panel>

      {priceNotes.length > 0 && (
        <Panel title="Fiyat notları">
          <PriceNoteTable notes={priceNotes} />
        </Panel>
      )}
    </article>
  );
}
