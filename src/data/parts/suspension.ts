import type { SystemDefinition } from "./types";

export const suspension = {
  id: "suspension",
  name: "Süspansiyon ve direksiyon",
  summary:
    "Tekerleği yolda tutan, darbeyi emen ve aracı yönlendiren bağlantılar.",
  parts: [
    {
      id: "shock-absorbers",
      name: "Amortisörler",
      nameEn: "Shock absorbers",
      description:
        "Yayların salınımını söndürür. Üst takoz ve toz körüğüyle birlikte değiştirilir.",
      failureSigns: "Tümsekten sonra sallanma, yağlanmış gövde, vuruntu.",
      specs: [{ label: "Adet", value: "4", verified: true }],
    },
    {
      id: "coil-springs",
      name: "Helezon yaylar",
      nameEn: "Coil springs",
      description: "Aracın ağırlığını taşır ve yol darbesini karşılar.",
      failureSigns: "Bir köşede çökme, kırık yayda metalik ses.",
    },
    {
      id: "control-arms",
      name: "Salıncaklar",
      nameEn: "Control arms",
      description:
        "Tekerleği gövdeye bağlayan kollar. Burç ve rotilleri zamanla boşluk yapar.",
      failureSigns: "Bozuk yolda tok ses, düzensiz lastik aşınması.",
    },
    {
      id: "anti-roll-bar",
      name: "Viraj demiri",
      nameEn: "Anti-roll bar",
      description: "Sol ve sağ tekerleği bağlar, virajda yatmayı azaltır.",
      failureSigns: "Virajda fazla yatma, burçlardan gıcırtı.",
    },
    {
      id: "stabilizer-links",
      name: "Z rotlar",
      nameEn: "Stabilizer links",
      description:
        "Viraj demirini süspansiyona bağlayan kısa çubuklar. Uçlarındaki rotiller aşınır.",
      failureSigns: "Tümsekte ve bozuk yolda 'tak tok' sesi.",
    },
    {
      id: "steering-rack",
      name: "Direksiyon kutusu",
      nameEn: "Steering rack",
      description:
        "Direksiyonun dönüşünü tekerleklere iletir. Hidrolik yağ basıncıyla desteklenir.",
      failureSigns: "Direksiyonda boşluk, hidrolik yağ sızıntısı, uğultu.",
    },
  ],
} as const satisfies SystemDefinition;
