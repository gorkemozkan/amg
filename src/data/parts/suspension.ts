import type { SystemDefinition } from "./types";

export const suspension = {
  id: "suspension",
  name: { tr: "Süspansiyon ve direksiyon", en: "Suspension and steering" },
  summary: {
    tr: "Tekerleği yolda tutan, darbeyi emen ve aracı yönlendiren bağlantılar.",
    en: "The links that keep the wheels on the road, absorb bumps and steer the car.",
  },
  parts: [
    {
      id: "shock-absorbers",
      name: { tr: "Amortisörler", en: "Shock absorbers" },
      description: {
        tr: "Yayların salınımını söndürür. Üst takoz ve toz körüğüyle birlikte değiştirilir.",
        en: "Damp the bounce of the springs. They are replaced together with the top mount and dust boot.",
      },
      failureSigns: {
        tr: "Tümsekten sonra sallanma, yağlanmış gövde, vuruntu.",
        en: "Rocking after a bump, oily body, clunks.",
      },
      specs: [
        { label: { tr: "Adet", en: "Quantity" }, value: "4", verified: true },
      ],
    },
    {
      id: "coil-springs",
      name: { tr: "Helezon yaylar", en: "Coil springs" },
      description: {
        tr: "Aracın ağırlığını taşır ve yol darbesini karşılar.",
        en: "Carry the weight of the car and take the bumps.",
      },
      failureSigns: {
        tr: "Bir köşede çökme, kırık yayda metalik ses.",
        en: "One corner sagging, metallic noise from a broken spring.",
      },
    },
    {
      id: "control-arms",
      name: { tr: "Salıncaklar", en: "Control arms" },
      description: {
        tr: "Tekerleği gövdeye bağlayan kollar. Burç ve rotilleri zamanla boşluk yapar.",
        en: "The arms that connect the wheels to the body. Their bushes and ball joints develop play over time.",
      },
      failureSigns: {
        tr: "Bozuk yolda tok ses, düzensiz lastik aşınması.",
        en: "Dull knocks on rough roads, uneven tyre wear.",
      },
    },
    {
      id: "anti-roll-bar",
      name: { tr: "Viraj demiri", en: "Anti-roll bar" },
      description: {
        tr: "Sol ve sağ tekerleği bağlar, virajda yatmayı azaltır.",
        en: "Links the left and right wheels and reduces body roll in bends.",
      },
      failureSigns: {
        tr: "Virajda fazla yatma, burçlardan gıcırtı.",
        en: "Excessive roll in bends, squeaking bushes.",
      },
    },
    {
      id: "stabilizer-links",
      name: { tr: "Z rotlar", en: "Stabilizer links" },
      description: {
        tr: "Viraj demirini süspansiyona bağlayan kısa çubuklar. Uçlarındaki rotiller aşınır.",
        en: "Short rods that connect the anti-roll bar to the suspension. The ball joints at their ends wear out.",
      },
      failureSigns: {
        tr: "Tümsekte ve bozuk yolda 'tak tok' sesi.",
        en: "Knocking over bumps and on rough roads.",
      },
    },
    {
      id: "steering-rack",
      name: { tr: "Direksiyon kutusu", en: "Steering rack" },
      description: {
        tr: "Direksiyonun dönüşünü tekerleklere iletir. Hidrolik yağ basıncıyla desteklenir.",
        en: "Passes the turn of the steering wheel to the wheels, assisted by hydraulic oil pressure.",
      },
      failureSigns: {
        tr: "Direksiyonda boşluk, hidrolik yağ sızıntısı, uğultu.",
        en: "Play in the steering, hydraulic oil leak, whine.",
      },
    },
  ],
} as const satisfies SystemDefinition;
