import type { SystemDefinition } from "./types";

export const cooling = {
  id: "cooling",
  name: { tr: "Soğutma ve kalorifer", en: "Cooling and heating" },
  summary: {
    tr: "Motoru çalışma sıcaklığında tutan ve kabini ısıtan su devresi.",
    en: "The coolant circuit that keeps the engine at working temperature and heats the cabin.",
  },
  parts: [
    {
      id: "radiator",
      name: { tr: "Radyatör", en: "Radiator" },
      description: {
        tr: "Sıcak soğutma suyunun ısısını havaya verir.",
        en: "Gives the heat of the hot coolant to the air.",
      },
      failureSigns: {
        tr: "Hararet, ön tarafta su izi.",
        en: "Overheating, traces of coolant at the front.",
      },
    },
    {
      id: "expansion-tank",
      name: { tr: "Genleşme kabı", en: "Expansion tank" },
      description: {
        tr: "Isınınca genleşen suya yer açar ve devredeki basıncı korur.",
        en: "Gives the coolant room to expand as it heats up and keeps the circuit under pressure.",
      },
      failureSigns: {
        tr: "Kapta çatlak, sık su ekleme ihtiyacı.",
        en: "Cracks in the tank, frequent topping up.",
      },
    },
    {
      id: "water-pump",
      name: { tr: "Devirdaim pompası", en: "Water pump" },
      description: {
        tr: "Soğutma suyunu motor ve radyatör arasında dolaştırır.",
        en: "Circulates the coolant between engine and radiator.",
      },
      failureSigns: {
        tr: "Pompa altında su izi, uğultu, hararet.",
        en: "Coolant traces under the pump, whine, overheating.",
      },
    },
    {
      id: "thermostat",
      name: { tr: "Termostat", en: "Thermostat" },
      description: {
        tr: "Motor soğukken radyatör yolunu kapatır, ısınınca açar. Böylece motor çabuk ısınır.",
        en: "Closes the way to the radiator while the engine is cold and opens it when warm, so the engine heats up quickly.",
      },
      failureSigns: {
        tr: "Geç ısınma veya hararet, zayıf kalorifer.",
        en: "Slow warm-up or overheating, weak heater.",
      },
    },
    {
      id: "heater-core",
      name: { tr: "Kalorifer peteği", en: "Heater core" },
      description: {
        tr: "Sıcak soğutma suyuyla kabin havasını ısıtır. İçinde tortu birikirse verimi düşer.",
        en: "Heats the cabin air with hot coolant. Deposits inside make it less effective.",
      },
      failureSigns: {
        tr: "Zayıf veya tek taraflı ısıtma, camda buğu, tatlı koku.",
        en: "Weak or one-sided heating, fogged windows, sweet smell.",
      },
    },
    {
      id: "coolant",
      name: { tr: "Soğutma suyu", en: "Coolant" },
      description: {
        tr: "Antifriz ve su karışımı. Donmayı ve korozyonu önler.",
        en: "A mix of antifreeze and water. Prevents freezing and corrosion.",
      },
      failureSigns: {
        tr: "Pas rengi, seviye düşmesi.",
        en: "Rusty colour, falling level.",
      },
    },
    {
      id: "cabin-filter",
      name: { tr: "Polen filtresi", en: "Cabin filter" },
      description: {
        tr: "Kabine giren havadaki toz, polen ve kokuyu tutar.",
        en: "Catches dust, pollen and odours in the air entering the cabin.",
      },
      failureSigns: {
        tr: "Zayıf hava üflemesi, küf kokusu.",
        en: "Weak air flow, musty smell.",
      },
    },
  ],
} as const satisfies SystemDefinition;
