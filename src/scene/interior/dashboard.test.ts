import { describe, expect, it } from "vitest";
import { skinDistance } from "../body/skin";
import { dashboardShape } from "./dashboard";

describe("dashboard", () => {
  it("fits under the windscreen and between the doors", () => {
    for (let u = 0; u <= 1; u += 1 / 32) {
      for (let v = 0; v <= 1; v += 1 / 32) {
        expect(skinDistance(...dashboardShape(u, v))).toBeLessThan(-0.02);
      }
    }
  });
});
