import type { SystemDefinition } from "./types";

export const airIntake = {
  id: "air-intake",
  name: "Hava ve kompresör",
  summary:
    "Havayı temizleyen, kompresörle sıkıştıran ve soğutup silindirlere veren hat.",
  parts: [
    {
      id: "air-filter",
      name: "Hava filtresi",
      nameEn: "Air filter",
      description: "Motora giren havadaki tozu tutar.",
      failureSigns: "Çekiş düşüklüğü, tüketim artışı.",
    },
    {
      id: "supercharger",
      name: "Kompresör",
      nameEn: "Supercharger",
      description:
        "Kayışla dönen roots tipi mekanik kompresör. İki rotor havayı emme hattına basar; turbodan farklı olarak egzoz gazı kullanmaz.",
      failureSigns: "Devirle artan uğultu veya cızırtı, güç kaybı.",
    },
    {
      id: "intercooler",
      name: "Intercooler",
      nameEn: "Intercooler",
      description:
        "Sıkışınca ısınan havayı soğutur. Soğuk hava daha yoğundur, daha çok güç verir.",
      failureSigns: "Hortumda yağ izi, yükte ıslık sesi, güç kaybı.",
    },
    {
      id: "throttle-body",
      name: "Gaz kelebeği",
      nameEn: "Throttle body",
      description:
        "Motora giren hava miktarını ayarlar. Rölanti devrini de bu parça tutar.",
      failureSigns: "Dalgalı rölanti, gaz tepkisinde gecikme.",
    },
    {
      id: "intake-manifold",
      name: "Emme manifoldu",
      nameEn: "Intake manifold",
      description: "Havayı dört silindire dağıtır.",
      failureSigns: "Hava kaçağı, düzensiz rölanti, fakir karışım kodları.",
    },
    {
      id: "pcv-system",
      name: "Karter havalandırma (PCV)",
      nameEn: "Crankcase ventilation",
      description:
        "Karterde biriken gazı emme hattına geri verir. Hortumları zamanla sertleşip çatlar.",
      failureSigns: "Islık sesi, dalgalı rölanti, contalardan yağ sızması.",
    },
  ],
} as const satisfies SystemDefinition;
