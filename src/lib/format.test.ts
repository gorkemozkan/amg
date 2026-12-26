import { expect, it } from "vitest";
import { formatDate, formatKm, formatPrice } from "./format";

it("formats full and month-only dates", () => {
  expect(formatDate("2025-10-04")).toBe("4 Ekim 2025");
  expect(formatDate("2025-07")).toBe("Temmuz 2025");
});

it("formats amounts the Turkish way", () => {
  expect(formatPrice(98765.43)).toBe("98.765,43\u00a0TL");
  expect(formatKm(150000)).toBe("150.000\u00a0km");
});
