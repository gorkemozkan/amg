const THOUSANDS_ONLY = /^\d{1,3}(\.\d{3})+$/;

const decimal = new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 });

/** Reads Turkish input such as "1.234,56", "1234,56" or "15.300". */
export function parseDecimal(text: string): number | null {
  const compact = text.replace(/\s|TL|₺/gi, "");
  const usesTurkishFormat =
    compact.includes(",") || THOUSANDS_ONLY.test(compact);
  const normalized = usesTurkishFormat
    ? compact.replaceAll(".", "").replace(",", ".")
    : compact;

  return /^\d+(\.\d+)?$/.test(normalized) ? Number(normalized) : null;
}

export function formatDecimal(value: number | null | undefined): string {
  return value === null || value === undefined ? "" : decimal.format(value);
}
