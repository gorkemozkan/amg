import type { SystemDefinition } from "./types";

export const drivetrain = {
  id: "drivetrain",
  name: "Şanzıman ve aktarma",
  summary:
    "Motor gücünü arka tekerleklere taşıyan hat. Kılavuz 5 ileri otomatik 722.6 şanzımanı anlatır.",
  parts: [
    {
      id: "torque-converter",
      name: "Tork konvertörü",
      nameEn: "Torque converter",
      description:
        "Motorla şanzımanı yağ üzerinden bağlar. Kalkışta torku artırır, sabit hızda kilitlenir.",
      failureSigns: "Sabit hızda titreme, kalkışta gecikme.",
    },
    {
      id: "planetary-gears",
      name: "Planet dişli grupları",
      nameEn: "Planetary gear sets",
      description:
        "Vites oranlarını oluşturan dişli takımları. Hangi elemanın tutulduğu vitesi belirler.",
      failureSigns: "Belirli viteslerde uğultu.",
    },
    {
      id: "transmission-clutches",
      name: "Kavramalar ve frenler",
      nameEn: "Clutches and brakes",
      description:
        "Planet dişlilerin elemanlarını yağ basıncıyla tutar veya bırakır.",
      failureSigns: "Vites kaçırma, geç veya sert geçiş.",
    },
    {
      id: "valve-body",
      name: "Şanzıman beyni ve valf gövdesi",
      nameEn: "Valve body and conductor plate",
      description:
        "Vites geçişlerini yöneten hidrolik kanallar, solenoidler ve sensörler.",
      failureSigns: "Sert geçiş, viteste takılı kalma, arıza modu.",
    },
    {
      id: "atf-filter",
      name: "Şanzıman filtresi",
      nameEn: "ATF filter",
      description: "Şanzıman yağındaki balata tozunu ve parçacıkları tutar.",
      failureSigns: "Geç tutma, uğultu.",
    },
    {
      id: "atf-fluid",
      name: "Şanzıman yağı (ATF)",
      nameEn: "Automatic transmission fluid",
      description:
        "Şanzımanı yağlar, soğutur ve vites geçişleri için basınç sağlar.",
      failureSigns: "Koyu renk, yanık koku, sert geçiş.",
      specs: [{ label: "Beklenen onay", value: "MB 236.14", verified: false }],
    },
    {
      id: "driveshaft",
      name: "Şaft",
      nameEn: "Driveshaft",
      description:
        "Gücü şanzımandan arka diferansiyele taşır. Esnek kaplinleri titreşimi emer.",
      failureSigns: "Hızla artan titreşim, kalkışta vuruntu.",
    },
    {
      id: "differential",
      name: "Diferansiyel",
      nameEn: "Differential",
      description:
        "Gücü iki arka tekerleğe böler, virajda farklı hızda dönmelerini sağlar.",
      failureSigns: "Arkadan gelen uğultu, yağ sızıntısı.",
    },
    {
      id: "axle-shafts",
      name: "Arka akslar",
      nameEn: "Axle shafts",
      description: "Diferansiyelden tekerleklere giden miller.",
      failureSigns: "Yırtık körük, virajda tıkırtı.",
    },
    {
      id: "engine-mounts",
      name: "Motor takozları",
      nameEn: "Engine mounts",
      description:
        "Motoru gövdeye bağlayan iki sönümleyici takoz. Titreşimin kabine geçmesini önler.",
      failureSigns: "Rölantide ve vites geçişinde titreşim, vuruntu.",
      specs: [{ label: "Adet", value: "2", verified: true }],
    },
    {
      id: "transmission-mount",
      name: "Şanzıman takozu",
      nameEn: "Transmission mount",
      description: "Şanzımanın arkasını taşıyan takoz.",
      failureSigns: "R veya D'ye geçişte titreşim ve vuruntu.",
    },
  ],
} as const satisfies SystemDefinition;
