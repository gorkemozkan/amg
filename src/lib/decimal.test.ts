import { expect, it } from "vitest";
import { parseDecimal } from "./decimal";

it.each([
  ["1.234,56", 1234.56],
  ["1,234.56", 1234.56],
  ["1234,56", 1234.56],
  ["15.300", 15300],
  ["15,300", 15300],
  ["1.250.000", 1250000],
  ["1,250,000.5", 1250000.5],
  ["99.5", 99.5],
  ["8000 TL", 8000],
  ["0", 0],
])("reads %s", (text, value) => {
  expect(parseDecimal(text)).toBe(value);
});

it.each([
  "",
  "abc",
  "-5",
  "1,2,3",
  "12a",
  "1.234.56",
  "1,",
  "1234.567,8",
])("rejects %j", (text) => {
  expect(parseDecimal(text)).toBeNull();
});
