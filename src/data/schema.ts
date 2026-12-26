import { z } from "zod";
import { isPartId, type PartId } from "./parts";

const partId = z.custom<PartId>(
  (value) => typeof value === "string" && isPartId(value),
  { error: (issue) => `Unknown part id: ${String(issue.input)}` },
);

export const partIds = z.array(partId);

/** A full date, or only year and month when the exact day is not known. */
export const partialDate = z.union(
  [z.iso.date(), z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/)],
  { error: "date" },
);

const price = z.number().nonnegative();

export const vehicleSchema = z.object({
  name: z.string(),
  trim: z.string(),
  /** Empty until the owner fills it in, like the plate. */
  vin: z.string().length(17).or(z.literal("")),
  plate: z.string(),
  purchasedOn: partialDate.nullable(),
  mileage: z.object({ km: z.number().int(), date: partialDate }).nullable(),
  warning: z.string(),
  specs: z.array(
    z.object({ label: z.string(), value: z.string(), verified: z.boolean() }),
  ),
});

export const serviceRecordSchema = z.object({
  id: z.string(),
  title: z.string(),
  date: partialDate,
  mileage: z
    .object({ km: z.number().int(), approximate: z.boolean() })
    .nullable(),
  place: z.string().nullable(),
  items: z.array(
    z.object({
      name: z.string(),
      partNumber: z.string().optional(),
      quantity: z.string().optional(),
      /** Line total including VAT. */
      amount: price.optional(),
    }),
  ),
  labor: z.array(z.object({ name: z.string(), amount: price })),
  /** Some invoices list labor before VAT while the total includes it. */
  laborIncludesVat: z.boolean(),
  /** Amount actually paid. Null when it is not known. */
  total: price.nullable(),
  invoiceNumber: z.string().nullable(),
  notes: z.array(z.string()),
  openQuestions: z.array(z.string()),
  partIds,
});

/** A photo or video in the account's private storage. */
export const issueMediaSchema = z.object({
  /** Where the file is stored, which also identifies it. */
  path: z.string(),
  type: z.enum(["image", "video"]),
  caption: z.string(),
});

export const issueSchema = z.object({
  id: z.string(),
  title: z.string(),
  severity: z.enum(["high", "medium", "low"]),
  status: z.enum(["open", "monitoring", "resolved"]),
  symptom: z.string(),
  explanation: z.string().optional(),
  decision: z.string().optional(),
  /** Ordered from most to least likely. */
  suspects: z.array(z.string()),
  measurements: z.array(z.object({ name: z.string(), done: z.boolean() })),
  notes: z.array(z.string()),
  openQuestions: z.array(z.string()),
  partIds,
  /** What happened and when. Older records do not have it, nor media. */
  events: z
    .array(z.object({ date: partialDate, text: z.string() }))
    .default([]),
  media: z.array(issueMediaSchema).default([]),
});

export const taskCategories = [
  "mechanical",
  "exterior",
  "interior",
  "electrical",
  "cleaning",
] as const;

/** The columns of the board, in order. */
export const taskStatuses = ["backlog", "next", "inProgress", "done"] as const;

export const taskSchema = z.object({
  id: z.string(),
  title: z.string(),
  category: z.enum(taskCategories),
  status: z.enum(taskStatuses),
  partIds,
});

/** Saved records and backups from before 1.3 have two flags, not a status. */
const savedTaskSchema = z.preprocess((task) => {
  if (typeof task !== "object" || task === null || "status" in task) {
    return task;
  }
  const { done, isNext, ...rest } = task as Record<string, unknown>;
  return { ...rest, status: done ? "done" : isNext ? "next" : "backlog" };
}, taskSchema);

export const priceNoteSchema = z.object({
  id: z.string(),
  name: z.string(),
  preference: z.string(),
  range: z.object({ min: price, max: price }).nullable(),
  estimated: z.boolean(),
  source: z.string(),
  date: partialDate.nullable(),
  partIds,
});

export const vehicleDataSchema = z.object({
  vehicle: vehicleSchema,
  serviceRecords: z.array(serviceRecordSchema),
  issues: z.array(issueSchema),
  tasks: z.array(savedTaskSchema),
  priceNotes: z.array(priceNoteSchema),
  qualityRules: z.array(z.string()),
});

export type Vehicle = z.infer<typeof vehicleSchema>;
export type ServiceRecord = z.infer<typeof serviceRecordSchema>;
export type Issue = z.infer<typeof issueSchema>;
export type IssueMedia = z.infer<typeof issueMediaSchema>;
export type Task = z.infer<typeof taskSchema>;
export type TaskStatus = Task["status"];
export type PriceNote = z.infer<typeof priceNoteSchema>;
export type VehicleData = z.infer<typeof vehicleDataSchema>;
