"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { StatusBadge } from "@/components/status-badge";
import { Card, CardContent } from "@/components/ui/card";
import { getPartStatus, type PartStatus } from "@/data/part-status";
import { partsOfSystem, type System, systems } from "@/data/parts";
import { useVehicleStore } from "@/data/vehicle-store";
import { useText } from "@/i18n/text";
import { partStatusDotClasses } from "./status-display";
import { systemIcons } from "./system-icons";

const HIGHLIGHTED_STATUSES: PartStatus[] = [
  "critical",
  "issue",
  "monitoring",
  "task",
];

export function SystemGrid() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {systems.map((system) => (
        <SystemCard key={system.id} system={system} />
      ))}
    </div>
  );
}

function SystemCard({ system }: { system: System }) {
  const t = useTranslations("parts");
  const locale = useLocale();
  const text = useText();
  const data = useVehicleStore();
  const statuses = partsOfSystem(system.id).map((part) =>
    getPartStatus(part.id, data),
  );
  const highlights = HIGHLIGHTED_STATUSES.map((status) => ({
    status,
    count: statuses.filter((item) => item === status).length,
  })).filter(({ count }) => count > 0);
  const Icon = systemIcons[system.id];

  return (
    <Card className="relative transition-colors hover:bg-accent/60">
      <CardContent className="flex h-full flex-col">
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-lg border bg-muted/50">
            <Icon className="size-4" />
          </span>
          <h2 className="font-medium text-base">
            <Link
              href={`/explore/${system.id}`}
              className="after:absolute after:inset-0"
            >
              {text(system.name)}
            </Link>
          </h2>
          <span className="ml-auto text-muted-foreground tabular-nums">
            {t("count", { count: system.parts.length })}
          </span>
        </div>
        <p className="mt-3 text-muted-foreground">{text(system.summary)}</p>
        {highlights.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
            {highlights.map(({ status, count }) => (
              <StatusBadge
                key={status}
                label={`${count} ${t(`statuses.${status}`).toLocaleLowerCase(locale)}`}
                dotClass={partStatusDotClasses[status]}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
