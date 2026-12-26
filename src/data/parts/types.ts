export type PartSpec = {
  label: string;
  value: string;
  /** False until the value is checked against WIS/EPC or an invoice. */
  verified: boolean;
};

export type PartDefinition = {
  id: string;
  name: string;
  nameEn: string;
  /** What the part does and how it works. */
  description: string;
  /** What the driver notices when it wears out. */
  failureSigns?: string;
  specs?: readonly PartSpec[];
};

export type SystemDefinition = {
  id: string;
  name: string;
  summary: string;
  parts: readonly PartDefinition[];
};
