"use client";

import { useTranslations } from "next-intl";
import { EmptyNote } from "@/components/empty-note";
import { Panel } from "@/components/panel";
import { spentByMonth, spentByPlace, totalSpent } from "@/data/costs";
import { useVehicleStore } from "@/data/vehicle-store";
import {
  AddRecordButton,
  EditRecordButton,
} from "@/features/record-forms/record-form-buttons";
import { useFormat } from "@/lib/format";
import { MonthlyChart } from "./monthly-chart";
import { PriceNoteTable } from "./price-note-table";

export function CostReport() {
  const t = useTranslations("costs");
  const format = useFormat();
  const { serviceRecords, priceNotes, qualityRules } = useVehicleStore();
  const total = totalSpent(serviceRecords);
  const places = spentByPlace(serviceRecords);
  const withoutTotal = serviceRecords.filter((record) => record.total === null);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <Panel
        title={format.price(total)}
        description={t("totalHint")}
        className="lg:col-span-2"
      >
        <MonthlyChart months={spentByMonth(serviceRecords)} />
        {withoutTotal.length > 0 && (
          <p className="mt-4 text-muted-foreground">
            {t("excluded", {
              titles: withoutTotal.map((record) => record.title).join(", "),
            })}
          </p>
        )}
      </Panel>

      <Panel title={t("byPlace")} description={t("byPlaceHint")}>
        {places.length === 0 && <EmptyNote>{t("noPayments")}</EmptyNote>}
        <dl className="space-y-4">
          {places.map((place) => (
            <PlaceShare
              key={place.key}
              name={place.key || t("unknownPlace")}
              amount={place.total}
              share={place.total / total}
            />
          ))}
        </dl>
      </Panel>

      <Panel
        title={t("priceNotes")}
        description={t("priceNotesHint")}
        action={<AddRecordButton kind="price-note" label={t("addPrice")} />}
        className="lg:col-span-2"
      >
        <PriceNoteTable notes={priceNotes} />
      </Panel>

      <Panel
        title={t("rules")}
        description={t("rulesHint")}
        action={
          <EditRecordButton
            form={{ kind: "quality-rules" }}
            label={t("editRules")}
          />
        }
      >
        {qualityRules.length === 0 && <EmptyNote>{t("noRules")}</EmptyNote>}
        <ul className="list-disc space-y-2 pl-4 text-muted-foreground">
          {qualityRules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}

type PlaceShareProps = { name: string; amount: number; share: number };

function PlaceShare({ name, amount, share }: PlaceShareProps) {
  const format = useFormat();
  return (
    <div>
      <div className="flex justify-between gap-4">
        <dt className="min-w-0 truncate" title={name}>
          {name}
        </dt>
        <dd className="shrink-0 text-muted-foreground tabular-nums">
          {format.price(amount)}
        </dd>
      </div>
      <div aria-hidden className="mt-1.5 h-1.5 rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-chart-1"
          style={{ width: `${share * 100}%` }}
        />
      </div>
    </div>
  );
}
