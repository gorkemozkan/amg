import type { SystemDefinition } from "./types";

export const interior = {
  id: "interior",
  name: "İç mekân ve elektrik",
  summary: "Koltuklar, konsol, kumandalar ve gövde elektroniği.",
  parts: [
    {
      id: "seats",
      name: "Koltuklar",
      nameEn: "Seats",
      description: "Ön ve arka koltuklar, başlıkları ve ayar mekanizmaları.",
      failureSigns: "Döşemede çatlak veya yırtık, boşluk, çalışmayan ayar.",
    },
    {
      id: "seat-bolts",
      name: "Koltuk bağlantı vidaları",
      nameEn: "Seat mounting bolts",
      description:
        "Koltuk raylarını tabana bağlar. Pas, tabanda nem olduğunu gösterebilir.",
      failureSigns: "Pas, koltukta boşluk.",
    },
    {
      id: "dashboard",
      name: "Torpido ve gösterge paneli",
      nameEn: "Dashboard",
      description:
        "Göstergeleri, müzik sistemini, klima kumandasını ve torpido gözünü taşır.",
      failureSigns: "Sönen aydınlatma veya piksel, gıcırtı, basmayan tuş.",
    },
    {
      id: "air-vents",
      name: "Klima menfezleri",
      nameEn: "Air vents",
      description: "Kabine üflenen havayı yönlendirir.",
      failureSigns: "Kırık kanat, yön tutmama.",
    },
    {
      id: "door-trim",
      name: "Kapı iç çıtaları",
      nameEn: "Door trim",
      description: "Kapı döşemesindeki krom görünümlü çıtalar.",
      failureSigns: "Soyulan kaplama, gevşeme.",
    },
    {
      id: "door-switches",
      name: "Kapı tuş takımları",
      nameEn: "Door switch panels",
      description: "Cam, ayna ve kilit kumandaları.",
      failureSigns: "Basmayan veya soyulan tuş.",
    },
    {
      id: "steering-wheel",
      name: "Direksiyon simidi",
      nameEn: "Steering wheel",
      description: "Deri kaplı direksiyon ve üzerindeki kumandalar.",
      failureSigns: "Parlayan veya soyulan deri.",
    },
    {
      id: "cruise-control",
      name: "Hız sabitleyici",
      nameEn: "Cruise control",
      description: "Direksiyon kolundan ayarlanan sabit hız kumandası.",
      failureSigns: "Devreye girmeme, hızı bırakma.",
    },
    {
      id: "center-console",
      name: "Orta konsol",
      nameEn: "Center console",
      description: "Konsol çerçevesi ve sürgülü kapağı.",
      failureSigns: "Çizik çerçeve, takılan sürgü.",
    },
    {
      id: "gear-selector",
      name: "Vites topuzu ve körüğü",
      nameEn: "Gear selector",
      description: "Vites kolunun deri topuzu ve körüğü.",
      failureSigns: "Aşınmış deri, yırtık körük.",
    },
    {
      id: "sam-modules",
      name: "SAM modülleri",
      nameEn: "Signal acquisition modules",
      description:
        "Aydınlatma, silecek, cam gibi gövde elektroniğini yöneten sigortalı kontrol üniteleri. Neme karşı hassastır.",
      failureSigns: "Birbiriyle ilgisiz elektrik arızaları.",
    },
  ],
} as const satisfies SystemDefinition;
