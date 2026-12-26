import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import { MEDIA_BUCKET } from "@/data/issue-media-rules";
import {
  issueSchema,
  partialDate,
  priceNoteSchema,
  serviceRecordSchema,
  taskSchema,
  vehicleSchema,
} from "@/data/schema";
import {
  changeIssue,
  removeById,
  upsertById,
  withIssue,
  withServiceRecord,
} from "@/data/updates";
import { collections } from "./read-tools";
import {
  findOrThrow,
  parseOrExplain,
  respond,
  saveRecords,
  type ToolContext,
} from "./tool-context";

/** Without an id a record is added; with one, only the given fields change. */
const id = z
  .string()
  .optional()
  .describe("Leave out to add a record. Give it to change one.");
const partIds = z.array(z.string()).describe("Part ids from search_parts");

const serviceInput = serviceRecordSchema
  .extend({ partIds })
  .partial()
  .extend({ id });
const issueInput = issueSchema
  .omit({ media: true })
  .extend({ partIds, events: issueSchema.shape.events.unwrap() })
  .partial()
  .extend({ id });
const taskInput = taskSchema.extend({ partIds }).partial().extend({ id });
const priceNoteInput = priceNoteSchema
  .extend({ partIds })
  .partial()
  .extend({ id });

const emptyService = {
  mileage: null,
  place: null,
  items: [],
  labor: [],
  laborIncludesVat: true,
  total: null,
  invoiceNumber: null,
  notes: [],
  openQuestions: [],
  partIds: [],
};
const emptyIssue = {
  status: "open",
  suspects: [],
  measurements: [],
  notes: [],
  openQuestions: [],
  partIds: [],
};
const emptyTask = { status: "backlog", partIds: [] };
const emptyPriceNote = {
  range: null,
  estimated: false,
  source: "",
  date: null,
  partIds: [],
};

/** The record as it will be saved, from what is stored and what is new. */
function merge<Schema extends z.ZodType>(
  schema: Schema,
  empty: object,
  records: { id: string }[],
  input: { id?: string },
  newId: string,
): z.output<Schema> {
  const existing = input.id ? findOrThrow(records, input.id) : empty;
  return parseOrExplain(schema, {
    ...existing,
    ...input,
    id: input.id ?? newId,
  });
}

export function registerWriteTools(server: McpServer, context: ToolContext) {
  server.registerTool(
    "save_service_record",
    {
      title: "Save service record",
      description:
        "Adds or changes a service visit. A new one needs title and date. Leave unknown facts out instead of guessing. The car's mileage moves forward with it.",
      inputSchema: serviceInput,
    },
    async (input) => {
      const newId = crypto.randomUUID();
      const data = await saveRecords(context, (current) =>
        withServiceRecord(
          current,
          merge(
            serviceRecordSchema,
            emptyService,
            current.serviceRecords,
            input,
            newId,
          ),
        ),
      );
      return respond(findOrThrow(data.serviceRecords, input.id ?? newId));
    },
  );

  server.registerTool(
    "save_issue",
    {
      title: "Save issue",
      description:
        "Adds or changes an issue. A new one needs title, severity and symptom. Set status to resolved when it is fixed. Lists you give replace the old ones; use add_issue_event to extend the timeline.",
      inputSchema: issueInput,
    },
    async (input) => {
      const newId = crypto.randomUUID();
      const data = await saveRecords(context, ({ issues }) => ({
        issues: withIssue(
          issues,
          merge(issueSchema, emptyIssue, issues, input, newId),
        ),
      }));
      return respond(findOrThrow(data.issues, input.id ?? newId));
    },
  );

  server.registerTool(
    "add_issue_event",
    {
      title: "Add issue event",
      description:
        "Adds one event to an issue's timeline, such as an observation or what a mechanic found.",
      inputSchema: z.object({
        issueId: z.string(),
        date: partialDate,
        text: z.string().min(1),
      }),
    },
    async ({ issueId, date, text }) => {
      const data = await saveRecords(context, ({ issues }) => {
        findOrThrow(issues, issueId);
        return {
          issues: changeIssue(issues, issueId, ({ events }) => ({
            events: [{ date, text }, ...events],
          })),
        };
      });
      return respond(findOrThrow(data.issues, issueId));
    },
  );

  server.registerTool(
    "save_task",
    {
      title: "Save task",
      description:
        "Adds or changes something to be done. A new one needs title and category. New ones start in the backlog. Move one over the board with status: backlog, next, inProgress, done.",
      inputSchema: taskInput,
    },
    async (input) => {
      const newId = crypto.randomUUID();
      const data = await saveRecords(context, ({ tasks }) => ({
        tasks: upsertById(
          tasks,
          merge(taskSchema, emptyTask, tasks, input, newId),
        ),
      }));
      return respond(findOrThrow(data.tasks, input.id ?? newId));
    },
  );

  server.registerTool(
    "save_price_note",
    {
      title: "Save price note",
      description:
        "Adds or changes the price of a part to buy. A new one needs name and preference, such as genuine or OEM.",
      inputSchema: priceNoteInput,
    },
    async (input) => {
      const newId = crypto.randomUUID();
      const data = await saveRecords(context, ({ priceNotes }) => ({
        priceNotes: upsertById(
          priceNotes,
          merge(priceNoteSchema, emptyPriceNote, priceNotes, input, newId),
        ),
      }));
      return respond(findOrThrow(data.priceNotes, input.id ?? newId));
    },
  );

  server.registerTool(
    "update_vehicle",
    {
      title: "Update vehicle",
      description:
        "Changes the given details of the car, such as the mileage. Lists you give replace the old ones.",
      inputSchema: vehicleSchema
        .partial()
        .extend({ qualityRules: z.array(z.string()).optional() }),
    },
    async ({ qualityRules, ...changes }) => {
      const data = await saveRecords(context, (current) => ({
        vehicle: { ...current.vehicle, ...changes },
        qualityRules: qualityRules ?? current.qualityRules,
      }));
      return respond({
        vehicle: data.vehicle,
        qualityRules: data.qualityRules,
      });
    },
  );

  server.registerTool(
    "delete_record",
    {
      title: "Delete record",
      description:
        "Deletes a record for good, with an issue's photos and videos. Ask the owner first. A solved issue should be set to resolved instead.",
      inputSchema: z.object({
        collection: z.enum(collections),
        id: z.string(),
      }),
      annotations: { destructiveHint: true },
    },
    async ({ collection, id }) => {
      let paths: string[] = [];
      await saveRecords(context, (current) => {
        const records: { id: string }[] = current[collection];
        findOrThrow(records, id);
        const issue = current.issues.find((candidate) => candidate.id === id);
        paths = issue?.media.map(({ path }) => path) ?? [];
        return { [collection]: removeById(records, id) };
      });
      if (paths.length > 0) {
        await context.supabase.storage.from(MEDIA_BUCKET).remove(paths);
      }
      return respond("Deleted.");
    },
  );
}
