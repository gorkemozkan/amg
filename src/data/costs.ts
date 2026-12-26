import type { ServiceRecord } from "./schema";

const VAT_RATE = 0.2;

type InvoiceLines = {
  items: { amount?: number }[];
  labor: { amount: number }[];
  laborIncludesVat: boolean;
};

const UNKNOWN_PLACE = "Yer belirtilmemiş";

export type CostGroup = { key: string; total: number };

/** Records without a known total are left out, never guessed. */
export function totalSpent(records: ServiceRecord[]): number {
  return roundToCents(
    records.reduce((sum, record) => sum + (record.total ?? 0), 0),
  );
}

export function spentByMonth(records: ServiceRecord[]): CostGroup[] {
  return groupTotals(records, (record) => record.date.slice(0, 7)).sort(
    (a, b) => a.key.localeCompare(b.key),
  );
}

export function spentByPlace(records: ServiceRecord[]): CostGroup[] {
  return groupTotals(records, (record) => record.place ?? UNKNOWN_PLACE).sort(
    (a, b) => b.total - a.total,
  );
}

/** Sum of the invoice lines, or null when some lines have no amount. */
export function itemizedTotal(record: InvoiceLines): number | null {
  let itemsTotal = 0;
  for (const item of record.items) {
    if (item.amount === undefined) return null;
    itemsTotal += item.amount;
  }
  const laborTotal = record.labor.reduce((sum, line) => sum + line.amount, 0);
  const laborFactor = record.laborIncludesVat ? 1 : 1 + VAT_RATE;
  return roundToCents(itemsTotal + laborTotal * laborFactor);
}

function groupTotals(
  records: ServiceRecord[],
  getKey: (record: ServiceRecord) => string,
): CostGroup[] {
  const totals = new Map<string, number>();
  for (const record of records) {
    const key = getKey(record);
    if (record.total === null) continue;
    totals.set(key, (totals.get(key) ?? 0) + record.total);
  }
  return Array.from(totals, ([key, total]) => ({
    key,
    total: roundToCents(total),
  }));
}

function roundToCents(amount: number): number {
  return Math.round(amount * 100) / 100;
}
