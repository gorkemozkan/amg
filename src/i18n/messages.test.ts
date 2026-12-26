import { expect, it } from "vitest";
import en from "./messages/en.json";
import tr from "./messages/tr.json";

function shapeOf(messages: object): string[] {
  return Object.entries(messages).flatMap(([key, value]) =>
    typeof value === "string"
      ? [`${key} ${placeholders(value).join()}`]
      : shapeOf(value).map((path) => `${key}.${path}`),
  );
}

function placeholders(message: string): string[] {
  const names = message.matchAll(/\{(\w+)[,}]/g);
  return [...new Set(Array.from(names, ([, name]) => name))].sort();
}

it("has the same messages and placeholders in both languages", () => {
  expect(shapeOf(tr)).toEqual(shapeOf(en));
});
