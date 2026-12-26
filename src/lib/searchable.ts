/** Ignores case and accents, so "sanziman" finds "Şanzıman". */
export function toSearchable(text: string): string {
  return text
    .toLocaleLowerCase("tr")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replaceAll("ı", "i");
}
