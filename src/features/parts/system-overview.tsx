"use client";

import { LinkRow } from "@/components/link-row";
import { Panel } from "@/components/panel";
import { partPath, partsOfSystem, type System } from "@/data/parts";
import { useText } from "@/i18n/text";
import { EnglishName } from "./english-name";
import { PartStatusBadge } from "./part-status-badge";

export function SystemOverview({ system }: { system: System }) {
  const text = useText();

  return (
    <Panel title={text(system.name)} description={text(system.summary)}>
      <ul className="grid grid-cols-1 gap-x-10 lg:grid-cols-2">
        {partsOfSystem(system.id).map((part) => (
          <LinkRow key={part.id} href={partPath(part)}>
            <span className="min-w-0 flex-1">
              {text(part.name)}
              <EnglishName name={part.name} className="block text-xs" />
            </span>
            <PartStatusBadge partId={part.id} />
          </LinkRow>
        ))}
      </ul>
    </Panel>
  );
}
