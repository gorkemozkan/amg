import type { SystemDefinition } from "./types";

export const cylinderHead = {
  id: "cylinder-head",
  name: "Silindir kapağı",
  summary:
    "Havanın girişini ve egzozun çıkışını yöneten üst bölüm: iki eksantrik, 16 supap.",
  parts: [
    {
      id: "cylinder-head-housing",
      name: "Silindir kapağı",
      nameEn: "Cylinder head",
      description:
        "Yanma odalarının tavanı. Supapları, eksantrikleri, bujileri ve kanalları taşır.",
      failureSigns: "Suya yağ karışması, hararet, beyaz egzoz dumanı.",
    },
    {
      id: "camshafts",
      name: "Eksantrik milleri",
      nameEn: "Camshafts",
      description:
        "Biri emme, biri egzoz supaplarını açan iki mil. Krankın yarı hızında döner.",
      failureSigns: "Üstten gelen düzenli tıkırtı, güç kaybı.",
    },
    {
      id: "valves",
      name: "Supaplar",
      nameEn: "Valves",
      description:
        "Silindir başına iki emme, iki egzoz supabı. Yaylar supabı yuvasına geri bastırır.",
      failureSigns: "Kompresyon kaybı, tek silindirde tekleme.",
      specs: [{ label: "Adet", value: "16", verified: true }],
    },
    {
      id: "valve-cover",
      name: "Külbütör kapağı",
      nameEn: "Valve cover",
      description: "Eksantriklerin üstünü kapatır ve yağı içeride tutar.",
      failureSigns: "Kapak kenarında yağ terlemesi, yanık yağ kokusu.",
    },
  ],
} as const satisfies SystemDefinition;
