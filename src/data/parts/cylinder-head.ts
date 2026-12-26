import type { SystemDefinition } from "./types";

export const cylinderHead = {
  id: "cylinder-head",
  name: { tr: "Silindir kapağı", en: "Cylinder head" },
  summary: {
    tr: "Havanın girişini ve egzozun çıkışını yöneten üst bölüm: iki eksantrik, 16 supap.",
    en: "The upper section that controls air going in and exhaust going out: two camshafts, 16 valves.",
  },
  parts: [
    {
      id: "cylinder-head-housing",
      name: { tr: "Silindir kapağı", en: "Cylinder head" },
      description: {
        tr: "Yanma odalarının tavanı. Supapları, eksantrikleri, bujileri ve kanalları taşır.",
        en: "The roof of the combustion chambers. It holds the valves, camshafts, spark plugs and passages.",
      },
      failureSigns: {
        tr: "Suya yağ karışması, hararet, beyaz egzoz dumanı.",
        en: "Oil in the coolant, overheating, white exhaust smoke.",
      },
    },
    {
      id: "camshafts",
      name: { tr: "Eksantrik milleri", en: "Camshafts" },
      description: {
        tr: "Biri emme, biri egzoz supaplarını açan iki mil. Krankın yarı hızında döner.",
        en: "Two shafts, one opening the intake valves and one the exhaust valves. They turn at half the speed of the crankshaft.",
      },
      failureSigns: {
        tr: "Üstten gelen düzenli tıkırtı, güç kaybı.",
        en: "Regular ticking from the top, loss of power.",
      },
    },
    {
      id: "valves",
      name: { tr: "Supaplar", en: "Valves" },
      description: {
        tr: "Silindir başına iki emme, iki egzoz supabı. Yaylar supabı yuvasına geri bastırır.",
        en: "Two intake and two exhaust valves per cylinder. Springs press each valve back onto its seat.",
      },
      failureSigns: {
        tr: "Kompresyon kaybı, tek silindirde tekleme.",
        en: "Loss of compression, misfire on one cylinder.",
      },
      specs: [
        { label: { tr: "Adet", en: "Quantity" }, value: "16", verified: true },
      ],
    },
    {
      id: "valve-cover",
      name: { tr: "Külbütör kapağı", en: "Valve cover" },
      description: {
        tr: "Eksantriklerin üstünü kapatır ve yağı içeride tutar.",
        en: "Closes the top of the camshafts and keeps the oil in.",
      },
      failureSigns: {
        tr: "Kapak kenarında yağ terlemesi, yanık yağ kokusu.",
        en: "Oil seeping at the edge of the cover, smell of burnt oil.",
      },
    },
  ],
} as const satisfies SystemDefinition;
