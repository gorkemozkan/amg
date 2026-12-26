import type { Stroke } from "../engine/kinematics";

export const airColors = {
  cold: "#5db4ff",
  hot: "#ff9b52",
  exhaust: "#c0564b",
} as const;

export const oilColors = {
  pressure: "#ffc04d",
  returning: "#a8712a",
} as const;

export const strokeColors: Record<Stroke, string> = {
  intake: "#5db4ff",
  compression: "#a78bfa",
  power: "#ff7a33",
  exhaust: "#8b9099",
};

export const powerColor = "#ff9b52";

export const coolantColors = { cold: "#5db4ff", hot: "#ff5f57" } as const;

export const exhaustColors = {
  raw: "#d0604c",
  cleaned: "#4fd6b8",
} as const;
