"use client";

import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { EmptyNote } from "@/components/empty-note";
import { useVehicleStore } from "@/data/vehicle-store";
import { useFormat } from "@/lib/format";
import { ServiceCard } from "./service-card";

export function ServiceTimeline() {
  const t = useTranslations();
  const format = useFormat();
  const records = useVehicleStore((state) => state.serviceRecords);
  const purchasedOn = useVehicleStore((state) => state.vehicle.purchasedOn);

  if (records.length === 0 && !purchasedOn) {
    return <EmptyNote>{t("common.noServices")}</EmptyNote>;
  }

  return (
    <ol>
      {records.map((record) => (
        <TimelineEntry
          key={record.id}
          id={record.id}
          date={record.date}
          detail={record.mileage ? format.mileage(record.mileage) : undefined}
        >
          <ServiceCard record={record} />
        </TimelineEntry>
      ))}
      {purchasedOn && (
        <TimelineEntry id="purchase" date={purchasedOn}>
          <p className="text-sm">{t("service.purchase")}</p>
        </TimelineEntry>
      )}
    </ol>
  );
}

type TimelineEntryProps = {
  id: string;
  date: string;
  detail?: string;
  children: ReactNode;
};

function TimelineEntry({ id, date, detail, children }: TimelineEntryProps) {
  const format = useFormat();
  return (
    <li
      id={id}
      className="group grid scroll-mt-20 grid-cols-1 gap-x-6 md:grid-cols-[8rem_minmax(0,1fr)]"
    >
      <div className="pb-2 text-sm md:pt-4 md:text-right">
        <time dateTime={date} className="font-medium">
          {format.date(date)}
        </time>
        {detail && (
          <p className="text-muted-foreground tabular-nums">{detail}</p>
        )}
      </div>
      <div className="relative pb-6 md:border-l md:pl-6 md:group-last:border-transparent md:group-last:pt-4">
        <span
          aria-hidden
          className="absolute top-5 -left-1.5 hidden size-3 rounded-full border-2 border-background bg-muted-foreground group-target:bg-foreground md:block"
        />
        {children}
      </div>
    </li>
  );
}
