"use client";

import { LinkRow } from "@/components/link-row";
import { Panel } from "@/components/panel";
import { partPath, partsOfSystem, type System } from "@/data/parts";
import { useText } from "@/i18n/text";
import { OtherName } from "./other-name";
import { PartStatusBadge } from "./part-status-badge";

export function SystemOverview({ system }: { system: System }) {
  const text = useText();

  return (
    <Panel title={text(system.name)} description={text(system.summary)}>
      <ul>
        {partsOfSystem(system.id).map((part) => (
          <LinkRow key={part.id} href={partPath(part)}>
            <span className="min-w-0 flex-1">
              {text(part.name)}
              <span className="block text-muted-foreground text-xs">
                <OtherName name={part.name} />
              </span>
            </span>
            <PartStatusBadge partId={part.id} />
          </LinkRow>
        ))}
      </ul>
    </Panel>
  );
}
