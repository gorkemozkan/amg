import type { SystemDefinition } from "./types";

export const airIntake = {
  id: "air-intake",
  name: { tr: "Hava ve kompresör", en: "Air and supercharger" },
  summary: {
    tr: "Havayı temizleyen, kompresörle sıkıştıran ve soğutup silindirlere veren hat.",
    en: "Cleans the air, compresses it with the supercharger, cools it and feeds it to the cylinders.",
  },
  parts: [
    {
      id: "air-filter",
      name: { tr: "Hava filtresi", en: "Air filter" },
      description: {
        tr: "Motora giren havadaki tozu tutar.",
        en: "Catches dust in the air entering the engine.",
      },
      failureSigns: {
        tr: "Çekiş düşüklüğü, tüketim artışı.",
        en: "Weak pull, higher fuel consumption.",
      },
    },
    {
      id: "supercharger",
      name: { tr: "Kompresör", en: "Supercharger" },
      description: {
        tr: "Kayışla dönen roots tipi mekanik kompresör. İki rotor havayı emme hattına basar; turbodan farklı olarak egzoz gazı kullanmaz.",
        en: "A belt-driven roots-type compressor. Two rotors push air into the intake; unlike a turbo, it does not use exhaust gas.",
      },
      failureSigns: {
        tr: "Devirle artan uğultu veya cızırtı, güç kaybı.",
        en: "Whine or grinding that rises with engine speed, loss of power.",
      },
    },
    {
      id: "intercooler",
      name: { tr: "Intercooler", en: "Intercooler" },
      description: {
        tr: "Sıkışınca ısınan havayı soğutur. Soğuk hava daha yoğundur, daha çok güç verir.",
        en: "Cools the air that heats up as it is compressed. Cold air is denser and gives more power.",
      },
      failureSigns: {
        tr: "Hortumda yağ izi, yükte ıslık sesi, güç kaybı.",
        en: "Oil traces on a hose, whistling under load, loss of power.",
      },
    },
    {
      id: "throttle-body",
      name: { tr: "Gaz kelebeği", en: "Throttle body" },
      description: {
        tr: "Motora giren hava miktarını ayarlar. Rölanti devrini de bu parça tutar.",
        en: "Sets how much air enters the engine. It also controls the idle speed.",
      },
      failureSigns: {
        tr: "Dalgalı rölanti, gaz tepkisinde gecikme.",
        en: "Hunting idle, slow throttle response.",
      },
    },
    {
      id: "intake-manifold",
      name: { tr: "Emme manifoldu", en: "Intake manifold" },
      description: {
        tr: "Havayı dört silindire dağıtır.",
        en: "Distributes the air to the four cylinders.",
      },
      failureSigns: {
        tr: "Hava kaçağı, düzensiz rölanti, fakir karışım kodları.",
        en: "Air leak, uneven idle, lean mixture codes.",
      },
    },
    {
      id: "pcv-system",
      name: { tr: "Karter havalandırma (PCV)", en: "Crankcase ventilation" },
      description: {
        tr: "Karterde biriken gazı emme hattına geri verir. Hortumları zamanla sertleşip çatlar.",
        en: "Returns the gas that builds up in the crankcase to the intake. Its hoses harden and crack over time.",
      },
      failureSigns: {
        tr: "Islık sesi, dalgalı rölanti, contalardan yağ sızması.",
        en: "Whistling, hunting idle, oil seeping from gaskets.",
      },
    },
  ],
} as const satisfies SystemDefinition;
