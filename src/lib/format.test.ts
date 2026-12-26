import { expect, it } from "vitest";
import { createFormat } from "./format";

const tr = createFormat("tr");
const en = createFormat("en");

it("formats full and month-only dates", () => {
  expect(tr.date("2025-10-04")).toBe("4 Ekim 2025");
  expect(tr.date("2025-07")).toBe("Temmuz 2025");
  expect(en.date("2025-10-04")).toBe("4 October 2025");
  expect(en.date("2025-07")).toBe("July 2025");
});

it("formats amounts the way the reader writes them", () => {
  expect(tr.price(98765.43)).toBe("98.765,43\u00a0TL");
  expect(en.price(98765.43)).toBe("98,765.43\u00a0TL");
  expect(tr.mileage({ km: 150000, approximate: true })).toBe(
    "~150.000\u00a0km",
  );
  expect(en.km(150000)).toBe("150,000\u00a0km");
});

it("leaves the field of an unknown number empty", () => {
  expect(tr.input(null)).toBe("");
  expect(en.input(1250.5)).toBe("1,250.5");
});
