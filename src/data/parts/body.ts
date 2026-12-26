import type { SystemDefinition } from "./types";

export const body = {
  id: "body",
  name: "Kaporta ve dış",
  summary: "Gövde panelleri, camlar, aydınlatma, tekerlekler ve sunroof.",
  parts: [
    {
      id: "paint",
      name: "Boya ve kaporta",
      nameEn: "Paint and body panels",
      description: "Dış paneller ve üzerindeki boya, vernik katmanı.",
      failureSigns: "Çizik, matlaşma, pas kabarcığı.",
    },
    {
      id: "headlights",
      name: "Farlar",
      nameEn: "Headlights",
      description: "Ön aydınlatma grubu ve gövdeyle arasındaki contalar.",
      failureSigns: "Matlaşan cam, içeride buğu, zayıf ışık.",
      specs: [
        { label: "Sol conta", value: "A2048260991", verified: false },
        { label: "Sağ conta", value: "A2048261091", verified: false },
      ],
    },
    {
      id: "front-bumper",
      name: "Ön tampon",
      nameEn: "Front bumper",
      description:
        "AMG Sport Paketi tamponu, alt ızgaraları ve tamponu tutan panel.",
      failureSigns: "Sarkma, panel aralığının açılması.",
      specs: [
        {
          label: "Havalandırma ızgarası",
          value: "A204 885 01 53",
          verified: false,
        },
      ],
    },
    {
      id: "front-grille",
      name: "Ön panjur",
      nameEn: "Front grille",
      description: "Radyatöre hava geçiren, yıldızı taşıyan ön ızgara.",
      failureSigns: "Kırık çıta, solmuş krom.",
    },
    {
      id: "fender-liners",
      name: "Davlumbazlar",
      nameEn: "Fender liners",
      description: "Çamurluk içini su ve taştan koruyan plastik kaplamalar.",
      failureSigns: "Lastiğe sürtme sesi, eksik klips.",
      specs: [{ label: "Adet", value: "4", verified: true }],
    },
    {
      id: "rear-spoiler",
      name: "Arka rüzgarlık",
      nameEn: "Rear spoiler",
      description: "Bagaj kapağının üzerindeki rüzgarlık.",
      failureSigns: "Boya atması, kenarının kalkması.",
    },
    {
      id: "windows",
      name: "Camlar",
      nameEn: "Windows",
      description: "Ön cam, yan camlar, arka cam ve cam filmleri.",
      failureSigns: "Çizik, taş izi, kabaran film.",
    },
    {
      id: "wipers",
      name: "Cam silecekleri",
      nameEn: "Wipers",
      description: "Ön camı temizleyen silecek kolları ve lastikleri.",
      failureSigns: "İz bırakma, titreme, gıcırtı.",
    },
    {
      id: "sunroof",
      name: "Sunroof",
      nameEn: "Sunroof",
      description:
        "Açılır cam tavan, rayları ve kenar kapakçıkları. Raylar temiz ve yağlı olmalı.",
      failureSigns: "Kapanırken gıcırtı, takılma, rüzgar sesi.",
    },
    {
      id: "sunroof-drains",
      name: "Sunroof drenajları",
      nameEn: "Sunroof drains",
      description:
        "Sunroof çevresine giren suyu direklerin içinden dışarı akıtan hortumlar.",
      failureSigns: "Islak halı, tavan kenarında leke, elektrik arızaları.",
    },
    {
      id: "wheels",
      name: "Jantlar",
      nameEn: "Wheels",
      description: "17 inç alaşım jantlar.",
      failureSigns: "Hızda titreşim, kenar hasarı, oksitlenme.",
      specs: [{ label: "Çap", value: "17 inç", verified: true }],
    },
    {
      id: "wheel-bolts",
      name: "Jant bijonları",
      nameEn: "Wheel bolts",
      description:
        "Tekerleği poyraya bağlar. Çapraz sırayla, tork anahtarıyla sıkılır ve 50–100 km sonra kontrol edilir.",
      failureSigns: "Pas, yuvarlanmış baş, sökerken zorlanma.",
      specs: [
        { label: "Adet", value: "20", verified: true },
        {
          label: "Ölçü",
          value: "M12×1,5 · küresel oturma · 17 mm",
          verified: false,
        },
        { label: "Sıkma torku", value: "110 Nm", verified: false },
      ],
    },
    {
      id: "tires",
      name: "Lastikler",
      nameEn: "Tires",
      description:
        "Önde dar, arkada geniş lastik. Bu yüzden ön ve arka birbirinin yerine takılamaz.",
      failureSigns: "Düzensiz aşınma, uğultu, titreşim.",
      specs: [
        { label: "Ön", value: "225/45 R17", verified: false },
        { label: "Arka", value: "245/40 R17", verified: false },
      ],
    },
  ],
} as const satisfies SystemDefinition;
