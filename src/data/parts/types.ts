import type { Localized } from "@/i18n/text";

export type PartSpec = {
  label: Localized | string;
  value: Localized | string;
  /** False until the value is checked against WIS/EPC or an invoice. */
  verified: boolean;
};

export type PartDefinition = {
  id: string;
  name: Localized;
  /** What the part does and how it works. */
  description: Localized;
  /** What the driver notices when it wears out. */
  failureSigns?: Localized;
  specs?: readonly PartSpec[];
};

export type SystemDefinition = {
  id: string;
  name: Localized;
  summary: Localized;
  parts: readonly PartDefinition[];
};
