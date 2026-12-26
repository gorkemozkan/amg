import { describe, expect, it } from "vitest";
import { createExampleData } from "@/data/example-data";
import { createFormat } from "@/lib/format";
import {
  priceNoteFormSchema,
  toPriceNoteFormValues,
} from "./costs/price-note-form-schema";
import {
  issueFormSchema,
  toIssue,
  toIssueFormValues,
} from "./issues/issue-form-schema";
import {
  serviceFormSchema,
  toServiceFormValues,
} from "./service/service-form-schema";

const exampleData = createExampleData("en");

/** Opening a record and saving it untouched must not change it. */
describe.each(["en", "tr"] as const)("form round trip in %s", (locale) => {
  const format = createFormat(locale);

  it.each(exampleData.serviceRecords)("keeps service $id", (record) => {
    const values = serviceFormSchema.parse(toServiceFormValues(record, format));
    expect({ ...values, id: record.id }).toEqual(record);
  });

  it.each(exampleData.issues)("keeps issue $id", (issue) => {
    const values = issueFormSchema.parse(toIssueFormValues(issue));
    expect(toIssue(values, issue)).toEqual(issue);
  });

  it.each(exampleData.priceNotes)("keeps price note $id", (note) => {
    const values = priceNoteFormSchema.parse(
      toPriceNoteFormValues(note, format),
    );
    expect({ ...values, id: note.id }).toEqual(note);
  });
});

it("keeps finished measurements finished when others change", () => {
  const issue = {
    ...exampleData.issues[0],
    measurements: [
      { name: "A", done: true },
      { name: "B", done: false },
    ],
  };
  const form = { ...toIssueFormValues(issue), measurements: "A\nC" };
  expect(toIssue(issueFormSchema.parse(form), issue).measurements).toEqual([
    { name: "A", done: true },
    { name: "C", done: false },
  ]);
});
