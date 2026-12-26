import { beforeAll, expect, it } from "vitest";
import { ALICE, BOB, createTestDatabase } from "./test-database";

let runAs: Awaited<ReturnType<typeof createTestDatabase>>["runAs"];

const token = "t".repeat(32);
const addFile = (folder: string) =>
  `insert into storage.objects values ('issue-media', '${folder}/issue/a.jpg')`;

beforeAll(async () => {
  ({ runAs } = await createTestDatabase());
  await runAs(
    ALICE,
    `insert into issue_shares values ('${token}', '${ALICE}', 'issue')`,
  );
  await runAs(ALICE, addFile(ALICE));
});

it("lets only the owner see and turn off a link", async () => {
  const all = "select token from issue_shares";
  expect(await runAs(ALICE, all)).toHaveLength(1);
  expect(await runAs(BOB, all)).toHaveLength(0);
  expect(
    await runAs(BOB, "delete from issue_shares returning token"),
  ).toHaveLength(0);
  await expect(runAs(null, all)).rejects.toThrow("permission denied");
});

it("does not let anyone share someone else's issue", async () => {
  await expect(
    runAs(
      BOB,
      `insert into issue_shares values ('${"b".repeat(32)}', '${ALICE}', 'x')`,
    ),
  ).rejects.toThrow("row-level security");
});

it("keeps photos and videos private to their owner", async () => {
  const all = "select name from storage.objects";
  expect(await runAs(ALICE, all)).toHaveLength(1);
  expect(await runAs(BOB, all)).toHaveLength(0);
  expect(await runAs(null, all)).toHaveLength(0);
  await expect(runAs(BOB, addFile(ALICE))).rejects.toThrow(
    "row-level security",
  );
});
