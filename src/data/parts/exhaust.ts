import type { SystemDefinition } from "./types";

export const exhaust = {
  id: "exhaust",
  name: "Egzoz",
  summary: "Yanmış gazı arındırıp susturarak arkadan atan hat.",
  parts: [
    {
      id: "exhaust-manifold",
      name: "Egzoz manifoldu",
      nameEn: "Exhaust manifold",
      description: "Dört silindirin egzoz gazını tek hatta toplar.",
      failureSigns: "Soğukken tıkırtı, egzoz kokusu.",
    },
    {
      id: "catalytic-converter",
      name: "Katalizör",
      nameEn: "Catalytic converter",
      description: "Zararlı gazları kimyasal tepkimeyle azaltır.",
      failureSigns: "Motor arıza lambası, güç kaybı, içten tıngırtı.",
    },
    {
      id: "exhaust-pipes",
      name: "Egzoz alt boruları",
      nameEn: "Exhaust pipes",
      description: "Katalizörden susturucuya giden alt borular.",
      failureSigns: "Pas, delik, artan egzoz sesi.",
    },
    {
      id: "muffler",
      name: "Susturucu",
      nameEn: "Muffler",
      description: "Egzoz sesini odalar içinde söndürür.",
      failureSigns: "Patlak egzoz sesi, alttan tıngırtı.",
    },
  ],
} as const satisfies SystemDefinition;
