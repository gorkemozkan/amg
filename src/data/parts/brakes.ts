import type { SystemDefinition } from "./types";

export const brakes = {
  id: "brakes",
  name: { tr: "Fren", en: "Brakes" },
  summary: {
    tr: "Dört tekerlekte disk fren. Önler havalandırmalı, arkalar düz.",
    en: "Disc brakes on all four wheels, vented at the front and solid at the rear.",
  },
  parts: [
    {
      id: "front-brake-discs",
      name: { tr: "Ön fren diskleri", en: "Front brake discs" },
      description: {
        tr: "Frenlemenin büyük kısmını karşılar. İçindeki hava kanalları ısıyı atar.",
        en: "Do most of the braking. The air channels inside carry the heat away.",
      },
      failureSigns: {
        tr: "Frende direksiyon titremesi, disk kenarında basamak.",
        en: "Steering wheel shaking under braking, a lip at the edge of the disc.",
      },
      specs: [
        {
          label: { tr: "Parça no", en: "Part no." },
          value: "A204 421 36 12",
          verified: false,
        },
        {
          label: { tr: "Tip", en: "Type" },
          value: { tr: "Havalandırmalı", en: "Vented" },
          verified: true,
        },
      ],
    },
    {
      id: "rear-brake-discs",
      name: { tr: "Arka fren diskleri", en: "Rear brake discs" },
      description: {
        tr: "Arka tekerleklerin düz, havalandırmasız diskleri.",
        en: "The solid, unvented discs of the rear wheels.",
      },
      failureSigns: {
        tr: "Frende gövdede titreme, yüzeyde derin çizik.",
        en: "Body shaking under braking, deep scores on the surface.",
      },
      specs: [
        {
          label: { tr: "Parça no", en: "Part no." },
          value: "A204 423 15 12",
          verified: false,
        },
        {
          label: { tr: "Tip", en: "Type" },
          value: { tr: "Havalandırmasız", en: "Solid" },
          verified: true,
        },
      ],
    },
    {
      id: "brake-pads",
      name: { tr: "Fren balataları", en: "Brake pads" },
      description: {
        tr: "Kaliperin diske bastırdığı sürtünme yüzeyleri.",
        en: "The friction surfaces the caliper presses against the disc.",
      },
      failureSigns: {
        tr: "Metalik sürtme sesi, uzayan fren mesafesi.",
        en: "Metallic scraping, longer stopping distance.",
      },
      specs: [
        {
          label: { tr: "Parça no", en: "Part no." },
          value: "A000 420 02 05 · A000 420 03 05/64",
          verified: false,
        },
      ],
    },
    {
      id: "brake-calipers",
      name: { tr: "Fren kaliperleri", en: "Brake calipers" },
      description: {
        tr: "Hidrolik basınçla balataları diske bastırır.",
        en: "Press the pads against the disc with hydraulic pressure.",
      },
      failureSigns: {
        tr: "Bir tarafa çekme, tek tekerlekte ısınma.",
        en: "Pulling to one side, one wheel getting hot.",
      },
    },
    {
      id: "brake-wear-sensors",
      name: { tr: "Balata aşınma sensörleri", en: "Brake wear sensors" },
      description: {
        tr: "Balata inceldiğinde gösterge panelinde uyarı yakar.",
        en: "Light a warning on the instrument cluster when the pads get thin.",
      },
      failureSigns: {
        tr: "Balata yeniyken yanan uyarı.",
        en: "Warning light although the pads are new.",
      },
      specs: [
        {
          label: { tr: "Parça no", en: "Part no." },
          value: "A211 540 17 17",
          verified: false,
        },
      ],
    },
  ],
} as const satisfies SystemDefinition;
