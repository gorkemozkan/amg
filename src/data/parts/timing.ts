import type { SystemDefinition } from "./types";

export const timing = {
  id: "timing",
  name: { tr: "Zamanlama", en: "Timing" },
  summary: {
    tr: "Krank ile eksantrikleri eşzamanlı tutan zincir sistemi. Yağ basıncına bağlı çalışır.",
    en: "The chain drive that keeps the crankshaft and camshafts in step. It depends on oil pressure.",
  },
  parts: [
    {
      id: "timing-chain",
      name: { tr: "Triger zinciri", en: "Timing chain" },
      description: {
        tr: "Krankın dönüşünü iki eksantriğe taşır. Uzarsa supap zamanlaması kayar.",
        en: "Carries the rotation of the crankshaft to the two camshafts. If it stretches, the valve timing drifts.",
      },
      failureSigns: {
        tr: "Soğuk çalışmada zincir şıkırtısı, P0016 / P0017 kodları, düzensiz rölanti.",
        en: "Chain rattle on a cold start, codes P0016 / P0017, uneven idle.",
      },
    },
    {
      id: "timing-chain-tensioner",
      name: { tr: "Hidrolik zincir gergisi", en: "Timing chain tensioner" },
      description: {
        tr: "Yağ basıncıyla zinciri gergin tutar. Basınç gelene kadar zincir kısa süre gevşek kalabilir.",
        en: "Uses oil pressure to keep the chain tight. Until the pressure builds up, the chain can stay slack for a moment.",
      },
      failureSigns: {
        tr: "Gece bekledikten sonra ilk saniyelerde şıkırtı.",
        en: "Rattle in the first seconds after standing overnight.",
      },
    },
    {
      id: "timing-chain-guides",
      name: { tr: "Zincir kılavuzları", en: "Timing chain guides" },
      description: {
        tr: "Zincirin üzerinde kaydığı plastik yüzeyli raylar. Zincirin salınmasını önler.",
        en: "Plastic-faced rails the chain slides on. They stop it from swinging.",
      },
      failureSigns: {
        tr: "Zincir sesi, yağda plastik parçalar.",
        en: "Chain noise, bits of plastic in the oil.",
      },
    },
    {
      id: "camshaft-adjusters",
      name: { tr: "Eksantrik ayar üniteleri", en: "Camshaft adjusters" },
      description: {
        tr: "Eksantriklerin açısını yağ basıncıyla değiştirir. Kanatlı tiptedir; içindeki yağ boşalırsa basınç dolana kadar konumu oynayabilir.",
        en: "Change the angle of the camshafts with oil pressure. They are of the vane type; if the oil inside drains, their position can wander until pressure returns.",
      },
      failureSigns: {
        tr: "Soğuk çalışmada tıkırtı ve titreşim, Mercedes 1200 / 1208 kodları.",
        en: "Ticking and vibration on a cold start, Mercedes codes 1200 / 1208.",
      },
    },
    {
      id: "crankshaft-sprocket",
      name: { tr: "Krank dişlisi", en: "Crankshaft sprocket" },
      description: {
        tr: "Triger zincirini krank milinden döndüren küçük dişli.",
        en: "The small gear on the crankshaft that drives the timing chain.",
      },
      failureSigns: {
        tr: "Aşınmış diş yeni zinciri de hızla yıpratır.",
        en: "Worn teeth quickly wear out a new chain too.",
      },
    },
  ],
} as const satisfies SystemDefinition;
