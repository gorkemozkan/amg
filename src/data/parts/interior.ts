import type { SystemDefinition } from "./types";

export const interior = {
  id: "interior",
  name: { tr: "İç mekân ve elektrik", en: "Interior and electrics" },
  summary: {
    tr: "Koltuklar, konsol, kumandalar ve gövde elektroniği.",
    en: "Seats, console, controls and body electronics.",
  },
  parts: [
    {
      id: "seats",
      name: { tr: "Koltuklar", en: "Seats" },
      description: {
        tr: "Ön ve arka koltuklar, başlıkları ve ayar mekanizmaları.",
        en: "Front and rear seats, their headrests and adjusters.",
      },
      failureSigns: {
        tr: "Döşemede çatlak veya yırtık, boşluk, çalışmayan ayar.",
        en: "Cracked or torn upholstery, play, adjusters that do not work.",
      },
    },
    {
      id: "seat-bolts",
      name: { tr: "Koltuk bağlantı vidaları", en: "Seat mounting bolts" },
      description: {
        tr: "Koltuk raylarını tabana bağlar. Pas, tabanda nem olduğunu gösterebilir.",
        en: "Hold the seat rails to the floor. Rust can point to moisture in the floor.",
      },
      failureSigns: {
        tr: "Pas, koltukta boşluk.",
        en: "Rust, play in the seat.",
      },
    },
    {
      id: "dashboard",
      name: { tr: "Torpido ve gösterge paneli", en: "Dashboard" },
      description: {
        tr: "Göstergeleri, müzik sistemini, klima kumandasını ve torpido gözünü taşır.",
        en: "Carries the instruments, the audio system, the climate controls and the glovebox.",
      },
      failureSigns: {
        tr: "Sönen aydınlatma veya piksel, gıcırtı, basmayan tuş.",
        en: "Lights or pixels going out, creaking, buttons that do not respond.",
      },
    },
    {
      id: "air-vents",
      name: { tr: "Klima menfezleri", en: "Air vents" },
      description: {
        tr: "Kabine üflenen havayı yönlendirir.",
        en: "Direct the air blown into the cabin.",
      },
      failureSigns: {
        tr: "Kırık kanat, yön tutmama.",
        en: "Broken vane, vent that does not hold its direction.",
      },
    },
    {
      id: "door-trim",
      name: { tr: "Kapı iç çıtaları", en: "Door trim" },
      description: {
        tr: "Kapı döşemesindeki krom görünümlü çıtalar.",
        en: "The chrome-look strips on the door panels.",
      },
      failureSigns: {
        tr: "Soyulan kaplama, gevşeme.",
        en: "Peeling finish, looseness.",
      },
    },
    {
      id: "door-switches",
      name: { tr: "Kapı tuş takımları", en: "Door switch panels" },
      description: {
        tr: "Cam, ayna ve kilit kumandaları.",
        en: "The controls for windows, mirrors and locks.",
      },
      failureSigns: {
        tr: "Basmayan veya soyulan tuş.",
        en: "Buttons that stick or peel.",
      },
    },
    {
      id: "steering-wheel",
      name: { tr: "Direksiyon simidi", en: "Steering wheel" },
      description: {
        tr: "Deri kaplı direksiyon ve üzerindeki kumandalar.",
        en: "The leather steering wheel and the controls on it.",
      },
      failureSigns: {
        tr: "Parlayan veya soyulan deri.",
        en: "Shiny or peeling leather.",
      },
    },
    {
      id: "cruise-control",
      name: { tr: "Hız sabitleyici", en: "Cruise control" },
      description: {
        tr: "Direksiyon kolundan ayarlanan sabit hız kumandası.",
        en: "The steady-speed control, set from a stalk on the steering column.",
      },
      failureSigns: {
        tr: "Devreye girmeme, hızı bırakma.",
        en: "Does not engage, or drops the set speed.",
      },
    },
    {
      id: "center-console",
      name: { tr: "Orta konsol", en: "Center console" },
      description: {
        tr: "Konsol çerçevesi ve sürgülü kapağı.",
        en: "The console frame and its sliding cover.",
      },
      failureSigns: {
        tr: "Çizik çerçeve, takılan sürgü.",
        en: "Scratched frame, sticking slider.",
      },
    },
    {
      id: "gear-selector",
      name: { tr: "Vites topuzu ve körüğü", en: "Gear selector" },
      description: {
        tr: "Vites kolunun deri topuzu ve körüğü.",
        en: "The leather knob and gaiter of the gear lever.",
      },
      failureSigns: {
        tr: "Aşınmış deri, yırtık körük.",
        en: "Worn leather, torn gaiter.",
      },
    },
    {
      id: "sam-modules",
      name: { tr: "SAM modülleri", en: "Signal acquisition modules" },
      description: {
        tr: "Aydınlatma, silecek, cam gibi gövde elektroniğini yöneten sigortalı kontrol üniteleri. Neme karşı hassastır.",
        en: "Fused control units that run body electronics such as lights, wipers and windows. They are sensitive to moisture.",
      },
      failureSigns: {
        tr: "Birbiriyle ilgisiz elektrik arızaları.",
        en: "Electrical faults that seem unrelated.",
      },
    },
  ],
} as const satisfies SystemDefinition;
