import type { SystemDefinition } from "./types";

export const ignitionFuel = {
  id: "ignition-fuel",
  name: { tr: "Ateşleme ve yakıt", en: "Ignition and fuel" },
  summary: {
    tr: "Yakıtı emme kanalına püskürten ve karışımı ateşleyen sistem.",
    en: "Sprays fuel into the intake port and ignites the mixture.",
  },
  parts: [
    {
      id: "ignition-coils",
      name: { tr: "Ateşleme bobinleri", en: "Ignition coils" },
      description: {
        tr: "Bujinin kıvılcımı için akü voltajını yükseltir.",
        en: "Raise the battery voltage for the spark.",
      },
      failureSigns: {
        tr: "Tek silindirde tekleme, yükte sarsıntı.",
        en: "Misfire on one cylinder, jerking under load.",
      },
    },
    {
      id: "spark-plugs",
      name: { tr: "Bujiler", en: "Spark plugs" },
      description: {
        tr: "Hava ve yakıt karışımını ateşler. Her silindirde bir tane.",
        en: "Ignite the mixture of air and fuel. One per cylinder.",
      },
      failureSigns: {
        tr: "Zor çalışma, tekleme, tüketim artışı.",
        en: "Hard starting, misfires, higher fuel consumption.",
      },
    },
    {
      id: "fuel-injectors",
      name: { tr: "Enjektörler", en: "Fuel injectors" },
      description: {
        tr: "Benzini emme kanalına püskürtür. Bu motorda direkt enjeksiyon yoktur.",
        en: "Spray petrol into the intake port. This engine has no direct injection.",
      },
      failureSigns: {
        tr: "Tekleme, yakıt kokusu, düzensiz rölanti.",
        en: "Misfires, smell of fuel, uneven idle.",
      },
    },
    {
      id: "fuel-rail",
      name: { tr: "Yakıt rayı", en: "Fuel rail" },
      description: {
        tr: "Benzini dört enjektöre eşit basınçla dağıtır.",
        en: "Supplies petrol to the four injectors at equal pressure.",
      },
      failureSigns: {
        tr: "Yakıt kokusu, uzun marş.",
        en: "Smell of fuel, long cranking.",
      },
    },
    {
      id: "lpg-system",
      name: { tr: "LPG sistemi", en: "LPG system" },
      description: {
        tr: "Araca sonradan takılabilen LPG dönüşümü: tank, regülatör, gaz enjektörleri ve elektronik ünite.",
        en: "An LPG conversion that can be fitted later: tank, regulator, gas injectors and control unit.",
      },
      failureSigns: {
        tr: "Yakıt geçişinde sarsıntı, gaz kokusu.",
        en: "Jerk when switching fuels, smell of gas.",
      },
    },
  ],
} as const satisfies SystemDefinition;
