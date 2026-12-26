import { expect, it } from "vitest";
import { formatDecimal, parseDecimal } from "./decimal";

it.each([
  ["1.234,56", 1234.56],
  ["1234,56", 1234.56],
  ["15.300", 15300],
  ["1.250.000", 1250000],
  ["99.5", 99.5],
  ["8000 TL", 8000],
  ["0", 0],
])("reads %s", (text, value) => {
  expect(parseDecimal(text)).toBe(value);
});

it.each(["", "abc", "-5", "1,2,3", "12a"])("rejects %j", (text) => {
  expect(parseDecimal(text)).toBeNull();
});

it("writes numbers the way they are read", () => {
  expect(formatDecimal(98765.43)).toBe("98.765,43");
  expect(formatDecimal(null)).toBe("");
});
