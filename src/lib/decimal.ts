const GROUPED = /^\d{1,3}([.,])\d{3}(?:\1\d{3})*(?:(?!\1)[.,]\d+)?$/;
const PLAIN = /^\d+(?:[.,]\d+)?$/;

/**
 * Reads both Turkish and English input: "1.234,56", "1,234.56" or "15.300".
 * A mark followed by exactly three digits groups thousands, because amounts
 * never have three decimals.
 */
export function parseDecimal(text: string): number | null {
  const compact = text.replace(/\s|TL|₺/gi, "");
  const [, thousandsMark] = compact.match(GROUPED) ?? [];
  const ungrouped = thousandsMark
    ? compact.replaceAll(thousandsMark, "")
    : compact;
  return PLAIN.test(ungrouped) ? Number(ungrouped.replace(",", ".")) : null;
}
