import { describe, expect, it } from "vitest";
import { startingCloseUps } from "../close-up/close-up";
import { getPartMode, type Selection } from "./part-mode";

const paint = { id: "paint", systemId: "body" } as const;
const wheels = { id: "wheels", systemId: "body" } as const;
const chain = { id: "timing-chain", systemId: "timing" } as const;
const tensioner = { id: "timing-chain-tensioner", systemId: "timing" } as const;
const pistons = { id: "pistons", systemId: "engine-block" } as const;

const xrayOn = { xray: true, isolate: false, closeUp: null };
const xrayOff = { xray: false, isolate: false, closeUp: null };
const chainSelected: Selection = {
  systemId: "timing",
  partId: "timing-chain",
};

describe("getPartMode", () => {
  it("only sees through the skin when nothing is selected", () => {
    expect(getPartMode(paint, {}, xrayOn)).toBe("ghost");
    expect(getPartMode(pistons, {}, xrayOn)).toBe("solid");
    expect(getPartMode(paint, {}, xrayOff)).toBe("solid");
  });

  it("dims everything around a selected part", () => {
    expect(getPartMode(chain, chainSelected, xrayOn)).toBe("solid");
    expect(getPartMode(tensioner, chainSelected, xrayOn)).toBe("nearby");
    expect(getPartMode(pistons, chainSelected, xrayOn)).toBe("ghost");
  });

  it("dims the skin for hidden parts even without x-ray", () => {
    expect(getPartMode(paint, chainSelected, xrayOff)).toBe("ghost");
  });

  it("keeps the car whole when an outer part is selected without x-ray", () => {
    const selection: Selection = { systemId: "body", partId: "wheels" };
    expect(getPartMode(wheels, selection, xrayOff)).toBe("highlighted");
    expect(getPartMode(paint, selection, xrayOff)).toBe("solid");
  });

  it("shows a whole system when no part is selected", () => {
    expect(getPartMode(chain, { systemId: "timing" }, xrayOn)).toBe("solid");
    expect(getPartMode(paint, { systemId: "timing" }, xrayOn)).toBe("ghost");
  });

  it("hides everything else when isolated", () => {
    const isolated = { ...xrayOn, isolate: true };
    expect(getPartMode(chain, chainSelected, isolated)).toBe("solid");
    expect(getPartMode(pistons, chainSelected, isolated)).toBe("hidden");
  });
});

describe("getPartMode in a close-up", () => {
  const engine = startingCloseUps.engine;
  const cover = { id: "valve-cover", systemId: "cylinder-head" } as const;

  it("takes the engine out of the car", () => {
    const assembled = { ...xrayOn, closeUp: engine };
    expect(getPartMode(wheels, {}, assembled)).toBe("hidden");
    expect(getPartMode(pistons, {}, assembled)).toBe("solid");
  });

  it("sees through the cover until it is taken off", () => {
    const apart = { ...xrayOn, closeUp: { ...engine, explode: 0.5 } };
    expect(getPartMode(cover, {}, { ...xrayOn, closeUp: engine })).toBe(
      "ghost",
    );
    expect(getPartMode(cover, {}, apart)).toBe("solid");
  });

  it("dims the parts a fluid does not pass through", () => {
    const oil = { ...xrayOn, closeUp: { ...engine, path: "oil" } } as const;
    expect(getPartMode(chain, {}, oil)).toBe("solid");
    expect(getPartMode(pistons, {}, oil)).toBe("ghost");
  });

  it("outlines the engine around the cooling system", () => {
    const block = {
      id: "engine-block-housing",
      systemId: "engine-block",
    } as const;
    const cooling = { ...xrayOn, closeUp: startingCloseUps.cooling };
    expect(getPartMode(block, {}, cooling)).toBe("ghost");
    expect(getPartMode(pistons, {}, cooling)).toBe("hidden");
  });
});
