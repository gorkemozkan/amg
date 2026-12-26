import { beforeAll, expect, it } from "vitest";
import { ALICE, BOB, createTestDatabase } from "./test-database";

let runAs: Awaited<ReturnType<typeof createTestDatabase>>["runAs"];

beforeAll(async () => {
  ({ runAs } = await createTestDatabase());
  await runAs(ALICE, `insert into vehicles values ('${ALICE}', '{}')`);
});

it("shows a vehicle to its owner only", async () => {
  expect(await runAs(ALICE, "select owner from vehicles")).toHaveLength(1);
  expect(await runAs(BOB, "select owner from vehicles")).toHaveLength(0);
  await expect(runAs(null, "select owner from vehicles")).rejects.toThrow(
    "permission denied",
  );
});

it("lets nobody change or take over someone else's vehicle", async () => {
  const update = "update vehicles set revision = 9 returning owner";
  expect(await runAs(BOB, update)).toHaveLength(0);
  await expect(
    runAs(BOB, `insert into vehicles values ('${ALICE}', '{}')`),
  ).rejects.toThrow("row-level security");
  await expect(
    runAs(ALICE, `update vehicles set owner = '${BOB}'`),
  ).rejects.toThrow("row-level security");
});
