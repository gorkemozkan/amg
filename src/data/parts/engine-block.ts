import type { SystemDefinition } from "./types";

export const engineBlock = {
  id: "engine-block",
  name: "Motor alt grubu",
  summary:
    "Pistonların doğrusal hareketini dönmeye çeviren ve motor yağını dolaştıran bölüm.",
  parts: [
    {
      id: "engine-block-housing",
      name: "Motor bloğu",
      nameEn: "Engine block",
      description:
        "Dört silindiri, krank yataklarını, yağ ve su kanallarını taşıyan ana gövde.",
      failureSigns: "Dışa yağ veya su sızıntısı, soğutma suyu eksilmesi.",
      specs: [
        { label: "Hacim", value: "1597 cc", verified: true },
        { label: "Çap × strok", value: "82 × 75,6 mm", verified: false },
      ],
    },
    {
      id: "crankshaft",
      name: "Krank mili",
      nameEn: "Crankshaft",
      description:
        "Pistonların itme kuvvetini dönme hareketine çevirir. Öndeki dişlisi triger zincirini, arkası şanzımanı döndürür.",
      failureSigns: "Yükte derinden gelen vuruntu, düşük yağ basıncı.",
    },
    {
      id: "pistons",
      name: "Pistonlar",
      nameEn: "Pistons",
      description:
        "Yanma basıncını karşılayıp biyele iletir. Segmanlar basıncı ve yağı ayrı tutar.",
      failureSigns: "Mavi egzoz dumanı, yağ eksiltme, kompresyon kaybı.",
    },
    {
      id: "connecting-rods",
      name: "Biyel kolları",
      nameEn: "Connecting rods",
      description: "Pistonu krank miline bağlayan kollar.",
      failureSigns: "Devirle artan metalik vuruntu.",
    },
    {
      id: "oil-pan",
      name: "Yağ karteri",
      nameEn: "Oil pan",
      description:
        "Motorun altındaki yağ deposu. Yağ pompası yağı buradan emer, yağ gece boyunca buraya geri süzülür.",
      failureSigns: "Araç altında yağ lekesi, yağ seviyesinde düşme.",
    },
    {
      id: "engine-undertray",
      name: "Motor karter muhafazası",
      nameEn: "Engine undertray",
      description:
        "Motorun altını taş, su ve çamurdan koruyan, hava akışını düzenleyen kapak.",
      failureSigns: "Hızda alttan çırpma sesi, sarkan plastik.",
    },
    {
      id: "oil-pump",
      name: "Yağ pompası",
      nameEn: "Oil pump",
      description:
        "Yağı karterden emip basınçla yataklara, zincir gergisine ve eksantrik ayar ünitelerine gönderir.",
      failureSigns: "Yağ basıncı uyarısı, ilk çalışmada uzun süren tıkırtı.",
    },
    {
      id: "oil-filter",
      name: "Yağ filtresi",
      nameEn: "Oil filter",
      description:
        "Yağdaki metal ve kurum parçacıklarını tutar. Her yağ değişiminde yenilenir.",
      failureSigns: "Tıkanırsa yağ filtrelenmeden dolaşır, aşınma hızlanır.",
    },
    {
      id: "oil-line",
      name: "Yağ borusu",
      nameEn: "Oil line",
      description: "Motor yağını blok dışından taşıyan boru hattı.",
      failureSigns: "Motor üzerinde yağ sızıntısı, yanık yağ kokusu.",
      specs: [{ label: "Parça no", value: "A2711870301", verified: false }],
    },
    {
      id: "oil-dipstick",
      name: "Yağ çubuğu",
      nameEn: "Oil dipstick",
      description: "Karterdeki yağ seviyesini ölçmeye yarar.",
      failureSigns: "Kırık tutamak, seviyenin okunamaması.",
    },
    {
      id: "engine-oil",
      name: "Motor yağı",
      nameEn: "Engine oil",
      description:
        "Yağlar, soğutur ve hidrolik basınç sağlar. Zincir gergisi ve eksantrik ayar üniteleri bu basınçla çalıştığı için viskozite bu motorda önemlidir.",
      failureSigns: "Soğukta tıkırtı, düzensiz rölanti, koyu ve kokulu yağ.",
      specs: [
        {
          label: "Beklenen onay",
          value: "MB 229.3 / 229.5",
          verified: false,
        },
      ],
    },
  ],
} as const satisfies SystemDefinition;
