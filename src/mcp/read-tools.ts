import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import { totalSpent } from "@/data/costs";
import { getPartStatus } from "@/data/part-status";
import { findPart, type Part, parts, systems } from "@/data/parts";
import { toSearchable } from "@/lib/searchable";
import {
  findOrThrow,
  loadRecords,
  respond,
  type ToolContext,
} from "./tool-context";

export const collections = [
  "serviceRecords",
  "issues",
  "tasks",
  "priceNotes",
] as const;

const readOnly = { readOnlyHint: true };

export function registerReadTools(server: McpServer, context: ToolContext) {
  server.registerTool(
    "get_overview",
    {
      title: "Get overview",
      description:
        "The car, its mileage, active issues, open tasks, recent services, total spent and quality rules. A good first call.",
      inputSchema: z.object({}),
      annotations: readOnly,
    },
    async () => {
      const data = await loadRecords(context);
      return respond({
        vehicle: data.vehicle,
        qualityRules: data.qualityRules,
        activeIssues: data.issues
          .filter(({ status }) => status !== "resolved")
          .map(({ id, title, severity, status, partIds }) => ({
            id,
            title,
            severity,
            status,
            partIds,
          })),
        openTasks: data.tasks
          .filter(({ status }) => status !== "done")
          .map(({ id, title, status }) => ({ id, title, status })),
        recentServices: data.serviceRecords
          .slice(0, 5)
          .map(({ id, title, date, total }) => ({ id, title, date, total })),
        totalSpent: totalSpent(data.serviceRecords),
      });
    },
  );

  server.registerTool(
    "get_records",
    {
      title: "Get records",
      description:
        "Full records of one kind, or a single one by id. Check here first so you do not add something twice.",
      inputSchema: z.object({
        collection: z.enum(collections),
        id: z.string().optional(),
      }),
      annotations: readOnly,
    },
    async ({ collection, id }) => {
      const records: { id: string }[] = (await loadRecords(context))[
        collection
      ];
      return respond(id ? findOrThrow(records, id) : records);
    },
  );

  server.registerTool(
    "search_parts",
    {
      title: "Search parts",
      description:
        "Finds part ids by English or Turkish name or part number. Records link to parts by these ids. Leave the query empty to list all.",
      inputSchema: z.object({ query: z.string().default("") }),
      annotations: readOnly,
    },
    async ({ query }) => {
      const words = toSearchable(query).split(/\s+/).filter(Boolean);
      const matches = parts.filter((part) => {
        const text = searchTextOf(part);
        return words.every((word) => text.includes(word));
      });
      return respond(
        matches.map(({ id, name, systemId }) => ({ id, name, systemId })),
      );
    },
  );

  server.registerTool(
    "get_part",
    {
      title: "Get part",
      description:
        "What a part does, how it fails, its specifications, and every record on it.",
      inputSchema: z.object({ partId: z.string() }),
      annotations: readOnly,
    },
    async ({ partId }) => {
      const part = findPart(partId);
      if (!part) {
        throw new Error(`Unknown part id "${partId}". Use search_parts.`);
      }
      const data = await loadRecords(context);
      const isLinked = ({ partIds }: { partIds: string[] }) =>
        partIds.includes(partId);
      return respond({
        ...part,
        status: getPartStatus(part.id, data),
        serviceRecords: data.serviceRecords.filter(isLinked),
        issues: data.issues.filter(isLinked),
        tasks: data.tasks.filter(isLinked),
        priceNotes: data.priceNotes.filter(isLinked),
      });
    },
  );
}

function searchTextOf(part: Part): string {
  const system = systems.find(({ id }) => id === part.systemId);
  return toSearchable(
    [
      part.id,
      ...Object.values(part.name),
      ...Object.values(system?.name ?? {}),
      ...(part.specs ?? []).flatMap(({ value }) =>
        typeof value === "string" ? value : Object.values(value),
      ),
    ].join(" "),
  );
}
