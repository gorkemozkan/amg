"use client";

import { LinkRow } from "@/components/link-row";
import { Panel } from "@/components/panel";
import { StatusBadge } from "@/components/status-badge";
import { getPartStatus } from "@/data/part-status";
import { partPath, partsOfSystem, type System } from "@/data/parts";
import { useVehicleStore } from "@/data/vehicle-store";
import { partStatusDisplay } from "./status-display";

export function SystemOverview({ system }: { system: System }) {
  const data = useVehicleStore();

  return (
    <Panel title={system.name} description={system.summary}>
      <ul>
        {partsOfSystem(system.id).map((part) => (
          <LinkRow key={part.id} href={partPath(part)}>
            <span className="min-w-0 flex-1">
              {part.name}
              <span lang="en" className="block text-muted-foreground text-xs">
                {part.nameEn}
              </span>
            </span>
            <StatusBadge {...partStatusDisplay[getPartStatus(part.id, data)]} />
          </LinkRow>
        ))}
      </ul>
    </Panel>
  );
}
