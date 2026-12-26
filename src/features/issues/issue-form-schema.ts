import { z } from "zod";
import { type Issue, issueSchema, partIds } from "@/data/schema";
import {
  joinLines,
  optionalText,
  requiredText,
  textLines,
} from "@/lib/form-fields";

export const issueFormSchema = z.object({
  title: requiredText,
  severity: issueSchema.shape.severity,
  status: issueSchema.shape.status,
  symptom: requiredText,
  explanation: optionalText,
  decision: optionalText,
  suspects: textLines,
  measurements: textLines,
  notes: textLines,
  openQuestions: textLines,
  partIds,
});

export type IssueFormValues = z.input<typeof issueFormSchema>;

export function toIssueFormValues(issue?: Issue): IssueFormValues {
  return {
    title: issue?.title ?? "",
    severity: issue?.severity ?? "medium",
    status: issue?.status ?? "open",
    symptom: issue?.symptom ?? "",
    explanation: issue?.explanation ?? "",
    decision: issue?.decision ?? "",
    suspects: joinLines(issue?.suspects ?? []),
    measurements: joinLines(issue?.measurements.map(({ name }) => name) ?? []),
    notes: joinLines(issue?.notes ?? []),
    openQuestions: joinLines(issue?.openQuestions ?? []),
    partIds: issue?.partIds ?? [],
  };
}

/** Measurements keep their checked state as long as their text is unchanged. */
export function toIssue(
  values: z.output<typeof issueFormSchema>,
  existing?: Issue,
): Issue {
  const doneNames = new Set(
    existing?.measurements.filter(({ done }) => done).map(({ name }) => name),
  );
  return {
    ...values,
    id: existing?.id ?? crypto.randomUUID(),
    measurements: values.measurements.map((name) => ({
      name,
      done: doneNames.has(name),
    })),
  };
}
