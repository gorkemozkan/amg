import type {
  ChassisCloseUp,
  CloseUp,
  CoolingCloseUp,
  DrivetrainCloseUp,
  EngineCloseUp,
} from "@/scene/close-up/close-up";
import {
  airColors,
  coolantColors,
  exhaustColors,
  oilColors,
  powerColor,
  strokeColors,
} from "@/scene/close-up/flow-colors";
import { FULLY_OPEN_AT, OPENS_AT } from "@/scene/cooling/thermostat";

export type Note = { text: string; legend: { label: string; color: string }[] };

const explodedNote: Note = {
  text: "Parçalar yaklaşık sökülme yönünde ayrılır. Sıra ve mesafeler gösterim içindir, söküm talimatı değildir.",
  legend: [],
};

const strokesNote: Note = {
  text: "Ağır çekim. Ateşleme sırası 1-3-4-2: her yarım krank turunda bir silindir iş yapar.",
  legend: [
    { label: "Emme", color: strokeColors.intake },
    { label: "Sıkıştırma", color: strokeColors.compression },
    { label: "İş", color: strokeColors.power },
    { label: "Egzoz", color: strokeColors.exhaust },
  ],
};

const airNote: Note = {
  text: "Hava filtreden geçer, kompresörde sıkışıp ısınır, intercoolerda soğur ve kelebekten silindirlere dağılır. Yanan gaz sağdaki egzoz manifoldundan çıkar.",
  legend: [
    { label: "Soğuk hava", color: airColors.cold },
    { label: "Sıkışmış sıcak hava", color: airColors.hot },
    { label: "Egzoz gazı", color: airColors.exhaust },
  ],
};

const oilLegend = [
  { label: "Basınçlı yağ", color: oilColors.pressure },
  { label: "Kartere dönen yağ", color: oilColors.returning },
];

const oilNote: Note = {
  text: "Pompa yağı karterden emer, filtreden geçirip krank yataklarına, zincir gergisine ve eksantrik ayar ünitelerine basar. Yağ sonra kartere geri süzülür.",
  legend: oilLegend,
};

const coldStartNote: Note = {
  text: "Gece boyunca yağ kartere süzülür. İlk turlarda gergi ve ayar üniteleri basınçsız kalır: zincir salınır, eksantrikler oynar. Soğuk çalıştırmadaki rölanti düzensizliğinin olası bir nedeni budur; teşhis yerine geçmez.",
  legend: oilLegend,
};

function engineNote({ path, coldStarts }: EngineCloseUp): Note {
  if (path === "air") return airNote;
  if (path === "oil") return coldStarts > 0 ? coldStartNote : oilNote;
  return strokesNote;
}

const powerLegend = [{ label: "Güç akışı", color: powerColor }];

function drivetrainNote({ gear, isTurning }: DrivetrainCloseUp): Note {
  if (isTurning) {
    return {
      text: "Virajda dıştaki tekerlek daha uzun yol alır. Ortadaki sarı dişliler kendi ekseninde dönerek iki aksın farklı hızda dönmesini sağlar.",
      legend: powerLegend,
    };
  }
  if (gear === "N") {
    return {
      text: "Boşta motor girişi döndürür ama hiçbir eleman gücü çıkışa taşımaz. Şaft durur.",
      legend: powerLegend,
    };
  }
  if (gear === "R") {
    return {
      text: "B3 freni arka taşıyıcıyı tutunca çıkış ters yöne döner. Sarı paketler o an tutulan kavrama ve frenlerdir.",
      legend: powerLegend,
    };
  }
  return {
    text: "Dişliler hiç ayrılmaz; vitesi, hangi kavrama ve frenin tutulduğu belirler. Sarı paketler o an tutulanlardır. Hesap 722.6 şanzımana göredir; aracında başka bir tip varsa oranlar değişir.",
    legend: powerLegend,
  };
}

function chassisNote({ brake, steer, roughness }: ChassisCloseUp): Note {
  if (brake > 0) {
    return {
      text: "Hidrolik basınç pistonu iter, kaliper kayar ve iki balata diski sıkar. Hareket ısıya dönüşür. Balata boşluğu görünsün diye büyütüldü.",
      legend: [{ label: "Isınan yüzey", color: powerColor }],
    };
  }
  if (roughness > 0) {
    return {
      text: "Tekerlek kalkınca yay sıkışır, amortisör salınımı söndürür. Z rotlar viraj demirini aşağı yukarı oynatır; rotilleri boşluk yaparsa 'tak tok' sesi buradan gelir.",
      legend: [],
    };
  }
  if (steer !== 0) {
    return {
      text: "Direksiyon mili pinyonu döndürür, kremayer sağa sola kayar ve rot kolları ön tekerlekleri çevirir.",
      legend: [],
    };
  }
  return {
    text: "Fren pedalına bas, direksiyonu çevir ya da yolu boz. Kamera sol ön tekerlekte durur, dört köşe birlikte hareket eder.",
    legend: [],
  };
}

function coolingNote({ temperature }: CoolingCloseUp): Note {
  const legend = [
    { label: "Soğuk su", color: coolantColors.cold },
    { label: "Sıcak su", color: coolantColors.hot },
  ];
  const limits = `Yaklaşık ${OPENS_AT} °C'de açılmaya başlar, ${FULLY_OPEN_AT} °C'de tam açıktır; değerler teyit edilmedi.`;
  return temperature < OPENS_AT
    ? {
        text: `Termostat kapalı: su yalnızca motorda ve kalorifer peteğinde döner, motor çabuk ısınır. ${limits}`,
        legend,
      }
    : {
        text: `Termostat açık: sıcak su radyatörden geçip soğuyarak pompaya döner. ${limits}`,
        legend,
      };
}

const exhaustNote: Note = {
  text: "Gaz dört silindirden sırayla, darbeler halinde çıkar. Katalizör zararlı gazları dönüştürür; odalı susturucular darbeleri yumuşatıp sesi keser.",
  legend: [
    { label: "Ham egzoz gazı", color: exhaustColors.raw },
    { label: "Katalizörden geçmiş gaz", color: exhaustColors.cleaned },
  ],
};

/** Explains what the close-up shows at this moment. */
export function noteFor(closeUp: CloseUp): Note {
  if (closeUp.explode > 0) return explodedNote;
  switch (closeUp.assembly) {
    case "engine":
      return engineNote(closeUp);
    case "drivetrain":
      return drivetrainNote(closeUp);
    case "chassis":
      return chassisNote(closeUp);
    case "cooling":
      return coolingNote(closeUp);
    case "exhaust":
      return exhaustNote;
  }
}
