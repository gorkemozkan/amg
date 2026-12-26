import { createClient } from "@supabase/supabase-js";
import { beforeEach, expect, it } from "vitest";
import type { Snapshot } from "@/data/account/records-repository";
import { createExampleData } from "@/data/example-data";
import { createRecordsHandler } from "./create-handler";

/** Stands in for the owner's row in the database. */
let stored: Snapshot;

const handle = createRecordsHandler({
  owner: "owner",
  // Not called by the tools tested here.
  supabase: createClient("http://localhost", "unused"),
  repository: {
    load: async () => stored,
    save: async (data, revision) => {
      stored = { data, revision: revision + 1 };
      return true;
    },
  },
  origin: "https://example.com",
});

async function request(method: string, params: object) {
  const response = await handle(
    new Request("https://example.com/api/mcp", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        accept: "application/json, text/event-stream",
      },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
    }),
  );
  const body = await response.text();
  const json = body.match(/^data: (.*)$/m)?.[1] ?? body;
  return JSON.parse(json).result;
}

async function callTool(name: string, args: object) {
  const { content, isError = false } = await request("tools/call", {
    name,
    arguments: args,
  });
  const [{ text }] = content;
  return { isError, text, value: isError ? undefined : JSON.parse(text) };
}

beforeEach(() => {
  stored = { data: createExampleData("en"), revision: 1 };
});

it("describes every tool with an input schema", async () => {
  const { tools } = await request("tools/list", {});
  expect(tools.length).toBeGreaterThan(10);
  for (const tool of tools) {
    expect(tool.description).not.toBe("");
    expect(tool.inputSchema.type).toBe("object");
  }
});

it("adds a service with only the known facts and moves the mileage", async () => {
  const { value } = await callTool("save_service_record", {
    title: "Coolant change",
    date: "2025-11-02",
    mileage: { km: 186_000, approximate: false },
    partIds: ["coolant"],
  });
  expect(stored.data.serviceRecords[0]).toEqual(value);
  expect(value).toMatchObject({ total: null, place: null, items: [] });
  expect(stored.data.vehicle.mileage).toEqual({
    km: 186_000,
    date: "2025-11-02",
  });
});

it("changes only the given fields of an issue", async () => {
  const [issue] = stored.data.issues;
  const { value } = await callTool("save_issue", {
    id: issue.id,
    status: "resolved",
  });
  expect(value).toEqual({ ...issue, status: "resolved" });
});

it("adds to the timeline without replacing it", async () => {
  const [issue] = stored.data.issues;
  const event = { date: "2025-10-20", text: "Mechanic replaced the seal." };
  const { value } = await callTool("add_issue_event", {
    issueId: issue.id,
    ...event,
  });
  expect(value.events).toEqual([event, ...issue.events]);
});

it("finds parts in both languages", async () => {
  const english = await callTool("search_parts", { query: "timing chain" });
  const turkish = await callTool("search_parts", { query: "triger zinciri" });
  const ids = (parts: { id: string }[]) => parts.map(({ id }) => id);
  expect(ids(english.value)).toContain("timing-chain");
  expect(ids(turkish.value)).toContain("timing-chain");
});

it.each([
  [
    "an unknown part",
    "save_task",
    { title: "A", category: "mechanical", partIds: ["wing"] },
    "Unknown part id: wing",
  ],
  ["a missing field", "save_issue", { title: "Noise" }, "severity"],
  ["an unknown id", "save_task", { id: "gone", status: "done" }, "gone"],
])("explains %s and saves nothing", async (_case, tool, args, message) => {
  const before = stored;
  const { isError, text } = await callTool(tool, args);
  expect(isError).toBe(true);
  expect(text).toContain(message);
  expect(stored).toBe(before);
});

it("does not attach files of another owner or issue", async () => {
  const { isError } = await callTool("attach_media", {
    issueId: stored.data.issues[0].id,
    media: { path: "someone-else/issue/a.jpg", type: "image", caption: "" },
  });
  expect(isError).toBe(true);
});
