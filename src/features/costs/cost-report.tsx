"use client";

import { EmptyNote } from "@/components/empty-note";
import { Panel } from "@/components/panel";
import { spentByMonth, spentByPlace, totalSpent } from "@/data/costs";
import { useVehicleStore } from "@/data/vehicle-store";
import {
  AddRecordButton,
  EditRecordButton,
} from "@/features/record-forms/record-form-buttons";
import { formatPrice } from "@/lib/format";
import { MonthlyChart } from "./monthly-chart";
import { PriceNoteTable } from "./price-note-table";

export function CostReport() {
  const { serviceRecords, priceNotes, qualityRules } = useVehicleStore();
  const total = totalSpent(serviceRecords);
  const places = spentByPlace(serviceRecords);
  const withoutTotal = serviceRecords.filter((record) => record.total === null);

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <Panel
        title={formatPrice(total)}
        description="Alımdan bu yana ödenen toplam, aylara göre"
        className="lg:col-span-2"
      >
        <MonthlyChart months={spentByMonth(serviceRecords)} />
        {withoutTotal.length > 0 && (
          <p className="mt-4 text-muted-foreground">
            Tutarı bilinmediği için dahil değil:{" "}
            {withoutTotal.map((record) => record.title).join(", ")}
          </p>
        )}
      </Panel>

      <Panel title="Yerlere göre" description="En çok ödenen üstte">
        {places.length === 0 && <EmptyNote>Henüz ödeme yok.</EmptyNote>}
        <dl className="space-y-4">
          {places.map((place) => (
            <PlaceShare
              key={place.key}
              name={place.key}
              amount={place.total}
              share={place.total / total}
            />
          ))}
        </dl>
      </Panel>

      <Panel
        title="Parça fiyat notları"
        description="Alınması düşünülen parçalar"
        action={<AddRecordButton kind="price-note" label="Fiyat ekle" />}
        className="lg:col-span-2"
      >
        <PriceNoteTable notes={priceNotes} />
      </Panel>

      <Panel
        title="Kalite kuralı"
        description="Parça alırken"
        action={
          <EditRecordButton
            form={{ kind: "quality-rules" }}
            label="Kalite kuralını düzenle"
          />
        }
      >
        {qualityRules.length === 0 && <EmptyNote>Henüz kural yok.</EmptyNote>}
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
  return (
    <div>
      <div className="flex justify-between gap-4">
        <dt className="min-w-0 truncate" title={name}>
          {name}
        </dt>
        <dd className="shrink-0 text-muted-foreground tabular-nums">
          {formatPrice(amount)}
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
