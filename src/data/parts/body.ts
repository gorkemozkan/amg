import type { SystemDefinition } from "./types";

export const body = {
  id: "body",
  name: { tr: "Kaporta ve dış", en: "Body and exterior" },
  summary: {
    tr: "Gövde panelleri, camlar, aydınlatma, tekerlekler ve sunroof.",
    en: "Body panels, glass, lights, wheels and the sunroof.",
  },
  parts: [
    {
      id: "paint",
      name: { tr: "Boya ve kaporta", en: "Paint and body panels" },
      description: {
        tr: "Dış paneller ve üzerindeki boya, vernik katmanı.",
        en: "The outer panels with their coat of paint and clear lacquer.",
      },
      failureSigns: {
        tr: "Çizik, matlaşma, pas kabarcığı.",
        en: "Scratches, dullness, rust bubbles.",
      },
    },
    {
      id: "headlights",
      name: { tr: "Farlar", en: "Headlights" },
      description: {
        tr: "Ön aydınlatma grubu ve gövdeyle arasındaki contalar.",
        en: "The front lamp units and the seals between them and the body.",
      },
      failureSigns: {
        tr: "Matlaşan cam, içeride buğu, zayıf ışık.",
        en: "Dull lens, condensation inside, weak light.",
      },
      specs: [
        {
          label: { tr: "Sol conta", en: "Left seal" },
          value: "A2048260991",
          verified: false,
        },
        {
          label: { tr: "Sağ conta", en: "Right seal" },
          value: "A2048261091",
          verified: false,
        },
      ],
    },
    {
      id: "front-bumper",
      name: { tr: "Ön tampon", en: "Front bumper" },
      description: {
        tr: "AMG Sport Paketi tamponu, alt ızgaraları ve tamponu tutan panel.",
        en: "The AMG Sport Package bumper, its lower grilles and the panel that holds it.",
      },
      failureSigns: {
        tr: "Sarkma, panel aralığının açılması.",
        en: "Sagging, widening panel gaps.",
      },
      specs: [
        {
          label: { tr: "Havalandırma ızgarası", en: "Air grille" },
          value: "A204 885 01 53",
          verified: false,
        },
      ],
    },
    {
      id: "front-grille",
      name: { tr: "Ön panjur", en: "Front grille" },
      description: {
        tr: "Radyatöre hava geçiren, yıldızı taşıyan ön ızgara.",
        en: "The front grille that lets air through to the radiator and carries the star.",
      },
      failureSigns: {
        tr: "Kırık çıta, solmuş krom.",
        en: "Broken slat, faded chrome.",
      },
    },
    {
      id: "fender-liners",
      name: { tr: "Davlumbazlar", en: "Fender liners" },
      description: {
        tr: "Çamurluk içini su ve taştan koruyan plastik kaplamalar.",
        en: "Plastic liners that protect the wheel arches from water and stones.",
      },
      failureSigns: {
        tr: "Lastiğe sürtme sesi, eksik klips.",
        en: "Rubbing against the tyre, missing clips.",
      },
      specs: [
        { label: { tr: "Adet", en: "Quantity" }, value: "4", verified: true },
      ],
    },
    {
      id: "rear-spoiler",
      name: { tr: "Arka rüzgarlık", en: "Rear spoiler" },
      description: {
        tr: "Bagaj kapağının üzerindeki rüzgarlık.",
        en: "The spoiler on the boot lid.",
      },
      failureSigns: {
        tr: "Boya atması, kenarının kalkması.",
        en: "Peeling paint, a lifting edge.",
      },
    },
    {
      id: "windows",
      name: { tr: "Camlar", en: "Windows" },
      description: {
        tr: "Ön cam, yan camlar, arka cam ve cam filmleri.",
        en: "Windscreen, side windows, rear window and window film.",
      },
      failureSigns: {
        tr: "Çizik, taş izi, kabaran film.",
        en: "Scratches, stone chips, bubbling film.",
      },
    },
    {
      id: "wipers",
      name: { tr: "Cam silecekleri", en: "Wipers" },
      description: {
        tr: "Ön camı temizleyen silecek kolları ve lastikleri.",
        en: "The wiper arms and blades that clean the windscreen.",
      },
      failureSigns: {
        tr: "İz bırakma, titreme, gıcırtı.",
        en: "Streaks, juddering, squeaking.",
      },
    },
    {
      id: "sunroof",
      name: { tr: "Sunroof", en: "Sunroof" },
      description: {
        tr: "Açılır cam tavan, rayları ve kenar kapakçıkları. Raylar temiz ve yağlı olmalı.",
        en: "The opening glass roof with its rails and side covers. The rails should be clean and greased.",
      },
      failureSigns: {
        tr: "Kapanırken gıcırtı, takılma, rüzgar sesi.",
        en: "Creaking when closing, sticking, wind noise.",
      },
    },
    {
      id: "sunroof-drains",
      name: { tr: "Sunroof drenajları", en: "Sunroof drains" },
      description: {
        tr: "Sunroof çevresine giren suyu direklerin içinden dışarı akıtan hortumlar.",
        en: "Hoses that lead water from around the sunroof out through the pillars.",
      },
      failureSigns: {
        tr: "Islak halı, tavan kenarında leke, elektrik arızaları.",
        en: "Wet carpet, stains at the edge of the headliner, electrical faults.",
      },
    },
    {
      id: "wheels",
      name: { tr: "Jantlar", en: "Wheels" },
      description: {
        tr: "17 inç alaşım jantlar.",
        en: "17-inch alloy wheels.",
      },
      failureSigns: {
        tr: "Hızda titreşim, kenar hasarı, oksitlenme.",
        en: "Vibration at speed, kerb damage, corrosion.",
      },
      specs: [
        {
          label: { tr: "Çap", en: "Diameter" },
          value: { tr: "17 inç", en: "17 in" },
          verified: true,
        },
      ],
    },
    {
      id: "wheel-bolts",
      name: { tr: "Jant bijonları", en: "Wheel bolts" },
      description: {
        tr: "Tekerleği poyraya bağlar. Çapraz sırayla, tork anahtarıyla sıkılır ve 50–100 km sonra kontrol edilir.",
        en: "Hold the wheel to the hub. They are tightened crosswise with a torque wrench and checked again after 50–100 km.",
      },
      failureSigns: {
        tr: "Pas, yuvarlanmış baş, sökerken zorlanma.",
        en: "Rust, rounded heads, hard to undo.",
      },
      specs: [
        { label: { tr: "Adet", en: "Quantity" }, value: "20", verified: true },
        {
          label: { tr: "Ölçü", en: "Size" },
          value: {
            tr: "M12×1,5 · küresel oturma · 17 mm",
            en: "M12×1.5 · ball seat · 17 mm",
          },
          verified: false,
        },
        {
          label: { tr: "Sıkma torku", en: "Torque" },
          value: "110 Nm",
          verified: false,
        },
      ],
    },
    {
      id: "tires",
      name: { tr: "Lastikler", en: "Tires" },
      description: {
        tr: "Önde dar, arkada geniş lastik. Bu yüzden ön ve arka birbirinin yerine takılamaz.",
        en: "Narrow tyres at the front, wide ones at the rear, so front and rear cannot be swapped.",
      },
      failureSigns: {
        tr: "Düzensiz aşınma, uğultu, titreşim.",
        en: "Uneven wear, humming, vibration.",
      },
      specs: [
        {
          label: { tr: "Ön", en: "Front" },
          value: "225/45 R17",
          verified: false,
        },
        {
          label: { tr: "Arka", en: "Rear" },
          value: "245/40 R17",
          verified: false,
        },
      ],
    },
  ],
} as const satisfies SystemDefinition;
