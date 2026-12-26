import { beforeAll, expect, it } from "vitest";
import { ALICE, BOB, createTestDatabase } from "./test-database";

let runAs: Awaited<ReturnType<typeof createTestDatabase>>["runAs"];

const add = (owner: string, digit: string) =>
  `insert into agent_tokens (owner, name, token_hash)
   values ('${owner}', 'Agent', '${digit.repeat(64)}')`;

beforeAll(async () => {
  ({ runAs } = await createTestDatabase());
  await runAs(ALICE, add(ALICE, "a"));
});

it("lets owners list and remove their agents, but not read the hash", async () => {
  expect(await runAs(ALICE, "select name from agent_tokens")).toHaveLength(1);
  await expect(
    runAs(ALICE, "select token_hash from agent_tokens"),
  ).rejects.toThrow("permission denied");
});

it("keeps agents out of reach of others", async () => {
  expect(await runAs(BOB, "select name from agent_tokens")).toHaveLength(0);
  expect(
    await runAs(BOB, "delete from agent_tokens returning id"),
  ).toHaveLength(0);
  await expect(runAs(BOB, add(ALICE, "b"))).rejects.toThrow(
    "row-level security",
  );
  await expect(runAs(null, "select id from agent_tokens")).rejects.toThrow(
    "permission denied",
  );
});
