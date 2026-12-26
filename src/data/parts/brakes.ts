import type { SystemDefinition } from "./types";

export const brakes = {
  id: "brakes",
  name: "Fren",
  summary: "Dört tekerlekte disk fren. Önler havalandırmalı, arkalar düz.",
  parts: [
    {
      id: "front-brake-discs",
      name: "Ön fren diskleri",
      nameEn: "Front brake discs",
      description:
        "Frenlemenin büyük kısmını karşılar. İçindeki hava kanalları ısıyı atar.",
      failureSigns: "Frende direksiyon titremesi, disk kenarında basamak.",
      specs: [
        { label: "Parça no", value: "A204 421 36 12", verified: false },
        { label: "Tip", value: "Havalandırmalı", verified: true },
      ],
    },
    {
      id: "rear-brake-discs",
      name: "Arka fren diskleri",
      nameEn: "Rear brake discs",
      description: "Arka tekerleklerin düz, havalandırmasız diskleri.",
      failureSigns: "Frende gövdede titreme, yüzeyde derin çizik.",
      specs: [
        { label: "Parça no", value: "A204 423 15 12", verified: false },
        { label: "Tip", value: "Havalandırmasız", verified: true },
      ],
    },
    {
      id: "brake-pads",
      name: "Fren balataları",
      nameEn: "Brake pads",
      description: "Kaliperin diske bastırdığı sürtünme yüzeyleri.",
      failureSigns: "Metalik sürtme sesi, uzayan fren mesafesi.",
      specs: [
        {
          label: "Parça no",
          value: "A000 420 02 05 · A000 420 03 05/64",
          verified: false,
        },
      ],
    },
    {
      id: "brake-calipers",
      name: "Fren kaliperleri",
      nameEn: "Brake calipers",
      description: "Hidrolik basınçla balataları diske bastırır.",
      failureSigns: "Bir tarafa çekme, tek tekerlekte ısınma.",
    },
    {
      id: "brake-wear-sensors",
      name: "Balata aşınma sensörleri",
      nameEn: "Brake wear sensors",
      description: "Balata inceldiğinde gösterge panelinde uyarı yakar.",
      failureSigns: "Balata yeniyken yanan uyarı.",
      specs: [{ label: "Parça no", value: "A211 540 17 17", verified: false }],
    },
  ],
} as const satisfies SystemDefinition;
