import type { SystemDefinition } from "./types";

export const timing = {
  id: "timing",
  name: "Zamanlama",
  summary:
    "Krank ile eksantrikleri eşzamanlı tutan zincir sistemi. Yağ basıncına bağlı çalışır.",
  parts: [
    {
      id: "timing-chain",
      name: "Triger zinciri",
      nameEn: "Timing chain",
      description:
        "Krankın dönüşünü iki eksantriğe taşır. Uzarsa supap zamanlaması kayar.",
      failureSigns:
        "Soğuk çalışmada zincir şıkırtısı, P0016 / P0017 kodları, düzensiz rölanti.",
    },
    {
      id: "timing-chain-tensioner",
      name: "Hidrolik zincir gergisi",
      nameEn: "Timing chain tensioner",
      description:
        "Yağ basıncıyla zinciri gergin tutar. Basınç gelene kadar zincir kısa süre gevşek kalabilir.",
      failureSigns: "Gece bekledikten sonra ilk saniyelerde şıkırtı.",
    },
    {
      id: "timing-chain-guides",
      name: "Zincir kılavuzları",
      nameEn: "Timing chain guides",
      description:
        "Zincirin üzerinde kaydığı plastik yüzeyli raylar. Zincirin salınmasını önler.",
      failureSigns: "Zincir sesi, yağda plastik parçalar.",
    },
    {
      id: "camshaft-adjusters",
      name: "Eksantrik ayar üniteleri",
      nameEn: "Camshaft adjusters",
      description:
        "Eksantriklerin açısını yağ basıncıyla değiştirir. Kanatlı tiptedir; içindeki yağ boşalırsa basınç dolana kadar konumu oynayabilir.",
      failureSigns:
        "Soğuk çalışmada tıkırtı ve titreşim, Mercedes 1200 / 1208 kodları.",
    },
    {
      id: "crankshaft-sprocket",
      name: "Krank dişlisi",
      nameEn: "Crankshaft sprocket",
      description: "Triger zincirini krank milinden döndüren küçük dişli.",
      failureSigns: "Aşınmış diş yeni zinciri de hızla yıpratır.",
    },
  ],
} as const satisfies SystemDefinition;
