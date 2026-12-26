import type { SystemDefinition } from "./types";

export const ignitionFuel = {
  id: "ignition-fuel",
  name: "Ateşleme ve yakıt",
  summary: "Yakıtı emme kanalına püskürten ve karışımı ateşleyen sistem.",
  parts: [
    {
      id: "ignition-coils",
      name: "Ateşleme bobinleri",
      nameEn: "Ignition coils",
      description: "Bujinin kıvılcımı için akü voltajını yükseltir.",
      failureSigns: "Tek silindirde tekleme, yükte sarsıntı.",
    },
    {
      id: "spark-plugs",
      name: "Bujiler",
      nameEn: "Spark plugs",
      description: "Hava ve yakıt karışımını ateşler. Her silindirde bir tane.",
      failureSigns: "Zor çalışma, tekleme, tüketim artışı.",
    },
    {
      id: "fuel-injectors",
      name: "Enjektörler",
      nameEn: "Fuel injectors",
      description:
        "Benzini emme kanalına püskürtür. Bu motorda direkt enjeksiyon yoktur.",
      failureSigns: "Tekleme, yakıt kokusu, düzensiz rölanti.",
    },
    {
      id: "fuel-rail",
      name: "Yakıt rayı",
      nameEn: "Fuel rail",
      description: "Benzini dört enjektöre eşit basınçla dağıtır.",
      failureSigns: "Yakıt kokusu, uzun marş.",
    },
    {
      id: "lpg-system",
      name: "LPG sistemi",
      nameEn: "LPG system",
      description:
        "Araca sonradan takılabilen LPG dönüşümü: tank, regülatör, gaz enjektörleri ve elektronik ünite.",
      failureSigns: "Yakıt geçişinde sarsıntı, gaz kokusu.",
    },
  ],
} as const satisfies SystemDefinition;
