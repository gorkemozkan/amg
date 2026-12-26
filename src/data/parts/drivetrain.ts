import type { SystemDefinition } from "./types";

export const drivetrain = {
  id: "drivetrain",
  name: { tr: "Şanzıman ve aktarma", en: "Gearbox and driveline" },
  summary: {
    tr: "Motor gücünü arka tekerleklere taşıyan hat. Kılavuz 5 ileri otomatik 722.6 şanzımanı anlatır.",
    en: "Carries engine power to the rear wheels. The guide describes the 5-speed automatic 722.6 gearbox.",
  },
  parts: [
    {
      id: "torque-converter",
      name: { tr: "Tork konvertörü", en: "Torque converter" },
      description: {
        tr: "Motorla şanzımanı yağ üzerinden bağlar. Kalkışta torku artırır, sabit hızda kilitlenir.",
        en: "Couples the engine to the gearbox through oil. It multiplies torque when pulling away and locks at a steady speed.",
      },
      failureSigns: {
        tr: "Sabit hızda titreme, kalkışta gecikme.",
        en: "Shudder at a steady speed, delay when pulling away.",
      },
    },
    {
      id: "planetary-gears",
      name: { tr: "Planet dişli grupları", en: "Planetary gear sets" },
      description: {
        tr: "Vites oranlarını oluşturan dişli takımları. Hangi elemanın tutulduğu vitesi belirler.",
        en: "The gear sets that form the ratios. Which element is held decides the gear.",
      },
      failureSigns: {
        tr: "Belirli viteslerde uğultu.",
        en: "Whine in certain gears.",
      },
    },
    {
      id: "transmission-clutches",
      name: { tr: "Kavramalar ve frenler", en: "Clutches and brakes" },
      description: {
        tr: "Planet dişlilerin elemanlarını yağ basıncıyla tutar veya bırakır.",
        en: "Hold or release the elements of the planetary gears with oil pressure.",
      },
      failureSigns: {
        tr: "Vites kaçırma, geç veya sert geçiş.",
        en: "Slipping gears, late or harsh shifts.",
      },
    },
    {
      id: "valve-body",
      name: {
        tr: "Şanzıman beyni ve valf gövdesi",
        en: "Valve body and conductor plate",
      },
      description: {
        tr: "Vites geçişlerini yöneten hidrolik kanallar, solenoidler ve sensörler.",
        en: "The hydraulic passages, solenoids and sensors that control the shifts.",
      },
      failureSigns: {
        tr: "Sert geçiş, viteste takılı kalma, arıza modu.",
        en: "Harsh shifts, stuck in one gear, limp mode.",
      },
    },
    {
      id: "atf-filter",
      name: { tr: "Şanzıman filtresi", en: "ATF filter" },
      description: {
        tr: "Şanzıman yağındaki balata tozunu ve parçacıkları tutar.",
        en: "Catches clutch dust and particles in the gearbox oil.",
      },
      failureSigns: { tr: "Geç tutma, uğultu.", en: "Late engagement, whine." },
    },
    {
      id: "atf-fluid",
      name: { tr: "Şanzıman yağı (ATF)", en: "Automatic transmission fluid" },
      description: {
        tr: "Şanzımanı yağlar, soğutur ve vites geçişleri için basınç sağlar.",
        en: "Lubricates and cools the gearbox and provides the pressure for shifting.",
      },
      failureSigns: {
        tr: "Koyu renk, yanık koku, sert geçiş.",
        en: "Dark colour, burnt smell, harsh shifts.",
      },
      specs: [
        {
          label: { tr: "Beklenen onay", en: "Expected approval" },
          value: "MB 236.14",
          verified: false,
        },
      ],
    },
    {
      id: "driveshaft",
      name: { tr: "Şaft", en: "Driveshaft" },
      description: {
        tr: "Gücü şanzımandan arka diferansiyele taşır. Esnek kaplinleri titreşimi emer.",
        en: "Carries power from the gearbox to the rear differential. Its flexible couplings absorb vibration.",
      },
      failureSigns: {
        tr: "Hızla artan titreşim, kalkışta vuruntu.",
        en: "Vibration that rises with speed, clunk when pulling away.",
      },
    },
    {
      id: "differential",
      name: { tr: "Diferansiyel", en: "Differential" },
      description: {
        tr: "Gücü iki arka tekerleğe böler, virajda farklı hızda dönmelerini sağlar.",
        en: "Splits the power between the rear wheels and lets them turn at different speeds in a bend.",
      },
      failureSigns: {
        tr: "Arkadan gelen uğultu, yağ sızıntısı.",
        en: "Whine from the rear, oil leak.",
      },
    },
    {
      id: "axle-shafts",
      name: { tr: "Arka akslar", en: "Axle shafts" },
      description: {
        tr: "Diferansiyelden tekerleklere giden miller.",
        en: "The shafts from the differential to the wheels.",
      },
      failureSigns: {
        tr: "Yırtık körük, virajda tıkırtı.",
        en: "Torn boot, clicking in bends.",
      },
    },
    {
      id: "engine-mounts",
      name: { tr: "Motor takozları", en: "Engine mounts" },
      description: {
        tr: "Motoru gövdeye bağlayan iki sönümleyici takoz. Titreşimin kabine geçmesini önler.",
        en: "Two damping mounts that hold the engine to the body and keep its vibration out of the cabin.",
      },
      failureSigns: {
        tr: "Rölantide ve vites geçişinde titreşim, vuruntu.",
        en: "Vibration and clunks at idle and when shifting.",
      },
      specs: [
        { label: { tr: "Adet", en: "Quantity" }, value: "2", verified: true },
      ],
    },
    {
      id: "transmission-mount",
      name: { tr: "Şanzıman takozu", en: "Transmission mount" },
      description: {
        tr: "Şanzımanın arkasını taşıyan takoz.",
        en: "The mount that carries the rear of the gearbox.",
      },
      failureSigns: {
        tr: "R veya D'ye geçişte titreşim ve vuruntu.",
        en: "Vibration and a clunk when selecting R or D.",
      },
    },
  ],
} as const satisfies SystemDefinition;
