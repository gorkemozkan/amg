import type { SystemDefinition } from "./types";

export const cooling = {
  id: "cooling",
  name: "Soğutma ve kalorifer",
  summary: "Motoru çalışma sıcaklığında tutan ve kabini ısıtan su devresi.",
  parts: [
    {
      id: "radiator",
      name: "Radyatör",
      nameEn: "Radiator",
      description: "Sıcak soğutma suyunun ısısını havaya verir.",
      failureSigns: "Hararet, ön tarafta su izi.",
    },
    {
      id: "expansion-tank",
      name: "Genleşme kabı",
      nameEn: "Expansion tank",
      description:
        "Isınınca genleşen suya yer açar ve devredeki basıncı korur.",
      failureSigns: "Kapta çatlak, sık su ekleme ihtiyacı.",
    },
    {
      id: "water-pump",
      name: "Devirdaim pompası",
      nameEn: "Water pump",
      description: "Soğutma suyunu motor ve radyatör arasında dolaştırır.",
      failureSigns: "Pompa altında su izi, uğultu, hararet.",
    },
    {
      id: "thermostat",
      name: "Termostat",
      nameEn: "Thermostat",
      description:
        "Motor soğukken radyatör yolunu kapatır, ısınınca açar. Böylece motor çabuk ısınır.",
      failureSigns: "Geç ısınma veya hararet, zayıf kalorifer.",
    },
    {
      id: "heater-core",
      name: "Kalorifer peteği",
      nameEn: "Heater core",
      description:
        "Sıcak soğutma suyuyla kabin havasını ısıtır. İçinde tortu birikirse verimi düşer.",
      failureSigns: "Zayıf veya tek taraflı ısıtma, camda buğu, tatlı koku.",
    },
    {
      id: "coolant",
      name: "Soğutma suyu",
      nameEn: "Coolant",
      description: "Antifriz ve su karışımı. Donmayı ve korozyonu önler.",
      failureSigns: "Pas rengi, seviye düşmesi.",
    },
    {
      id: "cabin-filter",
      name: "Polen filtresi",
      nameEn: "Cabin filter",
      description: "Kabine giren havadaki toz, polen ve kokuyu tutar.",
      failureSigns: "Zayıf hava üflemesi, küf kokusu.",
    },
  ],
} as const satisfies SystemDefinition;
