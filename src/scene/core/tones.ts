import type { PartStatus } from "@/data/part-status";

type Tone = {
  color: string;
  metalness: number;
  roughness: number;
  /** Housings and fluids are see-through so the parts inside stay visible. */
  opacity?: number;
  /** A clear layer on top, as on polished paint. */
  clearcoat?: number;
  /** Shines on its own, from 0 to 1. */
  glow?: number;
};

export const tones = {
  paint: { color: "#e6e3da", metalness: 0, roughness: 0.38, clearcoat: 1 },
  chrome: { color: "#e4e7ea", metalness: 1, roughness: 0.12 },
  aluminium: { color: "#b9bec4", metalness: 0.75, roughness: 0.42 },
  steel: { color: "#8d949c", metalness: 0.85, roughness: 0.35 },
  iron: { color: "#6a6f76", metalness: 0.6, roughness: 0.6 },
  plastic: { color: "#34373c", metalness: 0.1, roughness: 0.6 },
  rubber: { color: "#1d1e21", metalness: 0, roughness: 0.9 },
  leather: { color: "#404349", metalness: 0, roughness: 0.6 },
  fabric: { color: "#6b6f78", metalness: 0, roughness: 0.95 },
  needle: { color: "#ff5a36", metalness: 0, roughness: 0.5, glow: 0.6 },
  screen: { color: "#ffffff", metalness: 0, roughness: 0.35, glow: 0.7 },
  brass: { color: "#c39a55", metalness: 0.8, roughness: 0.35 },
  yellow: { color: "#e3b62f", metalness: 0, roughness: 0.5 },
  blue: { color: "#2f6fd0", metalness: 0.1, roughness: 0.5 },
  caliper: { color: "#b3202a", metalness: 0.2, roughness: 0.45 },
  tailLight: { color: "#c01220", metalness: 0.1, roughness: 0.3 },
  redGlass: { color: "#d3121f", metalness: 0, roughness: 0.05, opacity: 0.45 },
  clearGlass: { color: "#c9d3da", metalness: 0, roughness: 0.03, opacity: 0.2 },
  frosted: { color: "#c3cad0", metalness: 0.2, roughness: 0.35 },
  reflector: { color: "#aeb5bb", metalness: 0.75, roughness: 0.3 },
  daylight: { color: "#f3f7fb", metalness: 0, roughness: 0.3, glow: 0.7 },
  silver: { color: "#c9cdd1", metalness: 0.45, roughness: 0.35 },
  gloss: { color: "#0c0d0f", metalness: 0.1, roughness: 0.15 },
  mesh: { color: "#0e0f11", metalness: 0, roughness: 0.85 },
  seam: { color: "#2a2b2d", metalness: 0, roughness: 0.9 },
  navy: { color: "#1c2f57", metalness: 0.3, roughness: 0.3 },
  plate: { color: "#ffffff", metalness: 0, roughness: 0.5 },
  lens: { color: "#cfd8e0", metalness: 0.6, roughness: 0.12 },
  darkGlass: { color: "#0b0d10", metalness: 0.4, roughness: 0.08 },
  housing: { color: "#a9afb6", metalness: 0.4, roughness: 0.5, opacity: 0.15 },
  oil: { color: "#d08a24", metalness: 0, roughness: 0.2, opacity: 0.75 },
  atf: { color: "#c22f3a", metalness: 0, roughness: 0.2, opacity: 0.75 },
  coolant: { color: "#d8558c", metalness: 0, roughness: 0.3, opacity: 0.75 },
} as const satisfies Record<string, Tone>;

export type ToneName = keyof typeof tones;

/** WebGL cannot read the CSS variables; keep in step with globals.css. */
export const statusColors: Record<PartStatus, string> = {
  critical: "#fb5554",
  issue: "#f0a93b",
  monitoring: "#a78bfa",
  task: "#4ea3f5",
  serviced: "#4fc37f",
  none: "#565b63",
};
