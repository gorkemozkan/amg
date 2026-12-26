import type { Locale } from "@/i18n/routing";
import type { VehicleData } from "./schema";
import { createStarterData } from "./starter-data";

/** An invented car, for trying the app out and for the tests. */
export function createExampleData(locale: Locale): VehicleData {
  const say = (tr: string, en: string) => ({ tr, en })[locale];

  return {
    vehicle: {
      ...createStarterData(locale).vehicle,
      plate: "34 ABC 123",
      vin: "WDD00000000000000",
      purchasedOn: "2024-03",
      mileage: { km: 184_500, date: "2025-10-04" },
    },
    serviceRecords: [
      {
        id: "example-front-brakes",
        title: say("Ön fren bakımı", "Front brake service"),
        date: "2025-10-04",
        mileage: { km: 184_500, approximate: false },
        place: say("Örnek Oto Servis", "Example Garage"),
        items: [
          {
            name: say("Ön fren diski", "Front brake disc"),
            quantity: "2",
            amount: 6000,
          },
          {
            name: say("Ön balata takımı", "Front brake pad set"),
            quantity: say("1 takım", "1 set"),
            amount: 2500,
          },
        ],
        labor: [{ name: say("İşçilik", "Labour"), amount: 1500 }],
        laborIncludesVat: false,
        total: 10_300,
        invoiceNumber: "EXAMPLE-001",
        notes: [
          say(
            "İlk 300 km sert frenden kaçınılacak.",
            "Avoid hard braking for the first 300 km.",
          ),
        ],
        openQuestions: [],
        partIds: ["front-brake-discs", "brake-pads"],
      },
      {
        id: "example-oil-change",
        title: say("Yağ ve filtre bakımı", "Oil and filter service"),
        date: "2025-05-17",
        mileage: { km: 179_000, approximate: true },
        place: say("Örnek Oto Servis", "Example Garage"),
        items: [
          {
            name: say("Motor yağı 5W-40", "Engine oil 5W-40"),
            quantity: say("6 lt", "6 l"),
            amount: 3000,
          },
          {
            name: say("Yağ filtresi", "Oil filter"),
            quantity: "1",
            amount: 500,
          },
          {
            name: say("Hava filtresi", "Air filter"),
            quantity: "1",
            amount: 700,
          },
        ],
        labor: [{ name: say("İşçilik", "Labour"), amount: 800 }],
        laborIncludesVat: true,
        total: 5000,
        invoiceNumber: null,
        notes: [],
        openQuestions: [
          say(
            "Yağın MB 229.5 onayı var mı?",
            "Does the oil have MB 229.5 approval?",
          ),
        ],
        partIds: ["engine-oil", "oil-filter", "air-filter"],
      },
      {
        id: "example-spark-plugs",
        title: say("Buji değişimi", "Spark plug replacement"),
        date: "2024-11",
        mileage: null,
        place: null,
        items: [{ name: say("Buji", "Spark plug"), quantity: "4" }],
        labor: [],
        laborIncludesVat: true,
        total: null,
        invoiceNumber: null,
        notes: [],
        openQuestions: [],
        partIds: ["spark-plugs"],
      },
    ],
    issues: [
      {
        id: "example-slow-warm-up",
        title: say("Motor geç ısınıyor", "Engine warms up slowly"),
        severity: "high",
        status: "open",
        symptom: say(
          "Uzun yolda bile su sıcaklığı 80 °C'nin altında kalıyor.",
          "Even on long drives the coolant stays below 80 °C.",
        ),
        explanation: say(
          "Açık kalan bir termostat suyu sürekli radyatörden geçirir, motor çalışma sıcaklığına ulaşamaz.",
          "A thermostat stuck open sends coolant through the radiator all the time, so the engine never reaches its working temperature.",
        ),
        suspects: [
          say("Açık kalmış termostat", "Thermostat stuck open"),
          say(
            "Hatalı ölçen sıcaklık sensörü",
            "Temperature sensor reading wrong",
          ),
        ],
        measurements: [
          {
            name: say(
              "Test cihazında su sıcaklığı",
              "Coolant temperature on the diagnostic tool",
            ),
            done: true,
          },
          {
            name: say(
              "Isınırken üst radyatör hortumunun sıcaklığı",
              "Temperature of the upper radiator hose while warming up",
            ),
            done: false,
          },
        ],
        notes: [],
        openQuestions: [],
        partIds: ["thermostat"],
        events: [
          {
            date: "2025-09-28",
            text: say(
              "Uzun yolda ibre 75 °C civarında kaldı.",
              "On a long drive the gauge stayed around 75 °C.",
            ),
          },
          {
            date: "2025-09",
            text: say(
              "Kalorifer geç ısınmaya başladı.",
              "The heater started to take longer to warm up.",
            ),
          },
        ],
        media: [],
      },
      {
        id: "example-exhaust-rattle",
        title: say("Alttan tıngırtı", "Rattle from below"),
        severity: "medium",
        status: "open",
        symptom: say(
          "Rölantide, motor soğukken.",
          "At idle, with a cold engine.",
        ),
        decision: say(
          "Egzoz askıları bir sonraki bakımda kontrol edilecek.",
          "Check the exhaust hangers at the next service.",
        ),
        suspects: [],
        measurements: [],
        notes: [],
        openQuestions: [],
        partIds: ["exhaust-pipes"],
        events: [],
        media: [],
      },
      {
        id: "example-brake-squeal",
        title: say("Frende hafif cıyaklama", "Light brake squeal"),
        severity: "low",
        status: "monitoring",
        symptom: say(
          "Yeni balatadan sonra, düşük hızda.",
          "Since the new pads, at low speed.",
        ),
        suspects: [],
        measurements: [],
        notes: [
          say(
            "Balata alışınca geçmesi bekleniyor.",
            "Expected to stop once the pads have bedded in.",
          ),
        ],
        openQuestions: [],
        partIds: ["brake-calipers"],
        events: [],
        media: [],
      },
    ],
    tasks: [
      {
        id: "example-thermostat",
        title: say("Termostat değişimi", "Replace the thermostat"),
        category: "mechanical",
        status: "inProgress",
        partIds: ["thermostat", "coolant"],
      },
      {
        id: "example-cabin-filter",
        title: say("Polen filtresi", "Cabin filter"),
        category: "mechanical",
        status: "next",
        partIds: ["cabin-filter"],
      },
      {
        id: "example-wipers",
        title: say("Silecek lastikleri", "Wiper blades"),
        category: "exterior",
        status: "done",
        partIds: ["wipers"],
      },
      {
        id: "example-deep-clean",
        title: say("Detaylı iç temizlik", "Deep clean the interior"),
        category: "cleaning",
        status: "backlog",
        partIds: ["seats"],
      },
      {
        id: "example-headlight-bulbs",
        title: say("Far ampulleri", "Headlight bulbs"),
        category: "electrical",
        status: "backlog",
        partIds: ["headlights"],
      },
      {
        id: "example-window-seals",
        title: say("Cam fitillerini yağla", "Grease the window seals"),
        category: "exterior",
        status: "backlog",
        partIds: ["windows"],
      },
      {
        id: "example-rear-discs",
        title: say("Arka fren disklerini ölç", "Measure the rear brake discs"),
        category: "mechanical",
        status: "next",
        partIds: ["rear-brake-discs"],
      },
      {
        id: "example-battery-test",
        title: say("Akü testi", "Test the battery"),
        category: "electrical",
        status: "next",
        partIds: [],
      },
    ],
    priceNotes: [
      {
        id: "example-thermostat-price",
        name: say("Termostat", "Thermostat"),
        preference: "OEM",
        range: { min: 1500, max: 2500 },
        estimated: true,
        source: say("Örnek yedek parça sitesi", "Example parts website"),
        date: "2025-10-01",
        partIds: ["thermostat"],
      },
      {
        id: "example-shocks-price",
        name: say("Amortisör takımı", "Shock absorber set"),
        preference: say("Orijinal MB", "Genuine MB"),
        range: null,
        estimated: false,
        source: say("Yetkili servise sorulacak", "Ask the dealer"),
        date: null,
        partIds: ["shock-absorbers"],
      },
    ],
    qualityRules: [
      say(
        "Fren ve motor içi parçalarda orijinal ya da bilinen OEM markalar",
        "Genuine or well-known OEM brands for brakes and engine internals",
      ),
      say(
        "Her parçanın numarasını şasi numarasıyla doğrula",
        "Check every part number against the VIN",
      ),
    ],
  };
}
