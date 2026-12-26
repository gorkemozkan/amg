import type { SystemDefinition } from "./types";

export const engineBlock = {
  id: "engine-block",
  name: { tr: "Motor alt grubu", en: "Engine bottom end" },
  summary: {
    tr: "Pistonların doğrusal hareketini dönmeye çeviren ve motor yağını dolaştıran bölüm.",
    en: "Turns the straight-line motion of the pistons into rotation and circulates the engine oil.",
  },
  parts: [
    {
      id: "engine-block-housing",
      name: { tr: "Motor bloğu", en: "Engine block" },
      description: {
        tr: "Dört silindiri, krank yataklarını, yağ ve su kanallarını taşıyan ana gövde.",
        en: "The main casting. It holds the four cylinders, the crankshaft bearings and the oil and coolant passages.",
      },
      failureSigns: {
        tr: "Dışa yağ veya su sızıntısı, soğutma suyu eksilmesi.",
        en: "Oil or coolant leaking out, coolant level dropping.",
      },
      specs: [
        {
          label: { tr: "Hacim", en: "Displacement" },
          value: "1597 cc",
          verified: true,
        },
        {
          label: { tr: "Çap × strok", en: "Bore × stroke" },
          value: { tr: "82 × 75,6 mm", en: "82 × 75.6 mm" },
          verified: false,
        },
      ],
    },
    {
      id: "crankshaft",
      name: { tr: "Krank mili", en: "Crankshaft" },
      description: {
        tr: "Pistonların itme kuvvetini dönme hareketine çevirir. Öndeki dişlisi triger zincirini, arkası şanzımanı döndürür.",
        en: "Turns the push of the pistons into rotation. The sprocket at the front drives the timing chain, the rear end drives the gearbox.",
      },
      failureSigns: {
        tr: "Yükte derinden gelen vuruntu, düşük yağ basıncı.",
        en: "Deep knocking under load, low oil pressure.",
      },
    },
    {
      id: "pistons",
      name: { tr: "Pistonlar", en: "Pistons" },
      description: {
        tr: "Yanma basıncını karşılayıp biyele iletir. Segmanlar basıncı ve yağı ayrı tutar.",
        en: "Take the combustion pressure and pass it to the connecting rods. The rings keep pressure and oil apart.",
      },
      failureSigns: {
        tr: "Mavi egzoz dumanı, yağ eksiltme, kompresyon kaybı.",
        en: "Blue exhaust smoke, oil consumption, loss of compression.",
      },
    },
    {
      id: "connecting-rods",
      name: { tr: "Biyel kolları", en: "Connecting rods" },
      description: {
        tr: "Pistonu krank miline bağlayan kollar.",
        en: "The rods that connect the pistons to the crankshaft.",
      },
      failureSigns: {
        tr: "Devirle artan metalik vuruntu.",
        en: "Metallic knocking that rises with engine speed.",
      },
    },
    {
      id: "oil-pan",
      name: { tr: "Yağ karteri", en: "Oil pan" },
      description: {
        tr: "Motorun altındaki yağ deposu. Yağ pompası yağı buradan emer, yağ gece boyunca buraya geri süzülür.",
        en: "The oil reservoir under the engine. The oil pump draws from here, and the oil drains back into it overnight.",
      },
      failureSigns: {
        tr: "Araç altında yağ lekesi, yağ seviyesinde düşme.",
        en: "Oil stains under the car, falling oil level.",
      },
    },
    {
      id: "engine-undertray",
      name: { tr: "Motor karter muhafazası", en: "Engine undertray" },
      description: {
        tr: "Motorun altını taş, su ve çamurdan koruyan, hava akışını düzenleyen kapak.",
        en: "The cover that shields the underside of the engine from stones, water and mud, and guides the air flow.",
      },
      failureSigns: {
        tr: "Hızda alttan çırpma sesi, sarkan plastik.",
        en: "Flapping noise from below at speed, hanging plastic.",
      },
    },
    {
      id: "oil-pump",
      name: { tr: "Yağ pompası", en: "Oil pump" },
      description: {
        tr: "Yağı karterden emip basınçla yataklara, zincir gergisine ve eksantrik ayar ünitelerine gönderir.",
        en: "Draws oil from the pan and sends it under pressure to the bearings, the chain tensioner and the camshaft adjusters.",
      },
      failureSigns: {
        tr: "Yağ basıncı uyarısı, ilk çalışmada uzun süren tıkırtı.",
        en: "Oil pressure warning, ticking that lasts long after start-up.",
      },
    },
    {
      id: "oil-filter",
      name: { tr: "Yağ filtresi", en: "Oil filter" },
      description: {
        tr: "Yağdaki metal ve kurum parçacıklarını tutar. Her yağ değişiminde yenilenir.",
        en: "Catches metal and soot particles in the oil. It is replaced at every oil change.",
      },
      failureSigns: {
        tr: "Tıkanırsa yağ filtrelenmeden dolaşır, aşınma hızlanır.",
        en: "When clogged, oil circulates unfiltered and wear speeds up.",
      },
    },
    {
      id: "oil-line",
      name: { tr: "Yağ borusu", en: "Oil line" },
      description: {
        tr: "Motor yağını blok dışından taşıyan boru hattı.",
        en: "The pipe that carries engine oil outside the block.",
      },
      failureSigns: {
        tr: "Motor üzerinde yağ sızıntısı, yanık yağ kokusu.",
        en: "Oil leaking onto the engine, smell of burnt oil.",
      },
      specs: [
        {
          label: { tr: "Parça no", en: "Part no." },
          value: "A2711870301",
          verified: false,
        },
      ],
    },
    {
      id: "oil-dipstick",
      name: { tr: "Yağ çubuğu", en: "Oil dipstick" },
      description: {
        tr: "Karterdeki yağ seviyesini ölçmeye yarar.",
        en: "Measures the oil level in the pan.",
      },
      failureSigns: {
        tr: "Kırık tutamak, seviyenin okunamaması.",
        en: "Broken handle, level hard to read.",
      },
    },
    {
      id: "engine-oil",
      name: { tr: "Motor yağı", en: "Engine oil" },
      description: {
        tr: "Yağlar, soğutur ve hidrolik basınç sağlar. Zincir gergisi ve eksantrik ayar üniteleri bu basınçla çalıştığı için viskozite bu motorda önemlidir.",
        en: "Lubricates, cools and provides hydraulic pressure. The chain tensioner and the camshaft adjusters run on this pressure, so viscosity matters in this engine.",
      },
      failureSigns: {
        tr: "Soğukta tıkırtı, düzensiz rölanti, koyu ve kokulu yağ.",
        en: "Ticking when cold, uneven idle, dark oil with a strong smell.",
      },
      specs: [
        {
          label: { tr: "Beklenen onay", en: "Expected approval" },
          value: "MB 229.3 / 229.5",
          verified: false,
        },
      ],
    },
  ],
} as const satisfies SystemDefinition;
