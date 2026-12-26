import type { SystemDefinition } from "./types";

export const exhaust = {
  id: "exhaust",
  name: { tr: "Egzoz", en: "Exhaust" },
  summary: {
    tr: "Yanmış gazı arındırıp susturarak arkadan atan hat.",
    en: "Cleans the burnt gas, quietens it and leads it out at the back.",
  },
  parts: [
    {
      id: "exhaust-manifold",
      name: { tr: "Egzoz manifoldu", en: "Exhaust manifold" },
      description: {
        tr: "Dört silindirin egzoz gazını tek hatta toplar.",
        en: "Collects the exhaust gas of the four cylinders into one pipe.",
      },
      failureSigns: {
        tr: "Soğukken tıkırtı, egzoz kokusu.",
        en: "Ticking when cold, smell of exhaust.",
      },
    },
    {
      id: "catalytic-converter",
      name: { tr: "Katalizör", en: "Catalytic converter" },
      description: {
        tr: "Zararlı gazları kimyasal tepkimeyle azaltır.",
        en: "Reduces harmful gases through a chemical reaction.",
      },
      failureSigns: {
        tr: "Motor arıza lambası, güç kaybı, içten tıngırtı.",
        en: "Engine warning light, loss of power, rattle from inside.",
      },
    },
    {
      id: "exhaust-pipes",
      name: { tr: "Egzoz alt boruları", en: "Exhaust pipes" },
      description: {
        tr: "Katalizörden susturucuya giden alt borular.",
        en: "The pipes from the catalytic converter to the muffler.",
      },
      failureSigns: {
        tr: "Pas, delik, artan egzoz sesi.",
        en: "Rust, holes, louder exhaust.",
      },
    },
    {
      id: "muffler",
      name: { tr: "Susturucu", en: "Muffler" },
      description: {
        tr: "Egzoz sesini odalar içinde söndürür.",
        en: "Dampens the exhaust noise in its chambers.",
      },
      failureSigns: {
        tr: "Patlak egzoz sesi, alttan tıngırtı.",
        en: "Loud, blowing exhaust, rattle from below.",
      },
    },
  ],
} as const satisfies SystemDefinition;
