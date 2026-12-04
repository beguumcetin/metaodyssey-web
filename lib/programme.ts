/** One line of a day's schedule: time (empty when open-ended), TR text, EN text, highlighted. */
export type Slot = [time: string, tr: string, en: string, highlight?: boolean];

type DayText = { w: string; n: string; t: string; s: string };

export type ProgrammeDay = {
  d: string;
  tr: DayText;
  en: DayText;
  slots: Slot[];
};

export const PROGRAMME: ProgrammeDay[] = [
  {
    d: "13",
    tr: { w: "Pazar", n: "Varış günü", t: "Hoş geldiniz", s: "Ekipler Manisa'ya ulaşıyor, akşam ilk kez aynı sofrada." },
    en: { w: "Sunday", n: "Arrival day", t: "Welcome", s: "The teams reach Manisa and share their first dinner." },
    slots: [
      ["", "Ekiplerin Manisa'ya varışı ve otele giriş", "Teams arrive in Manisa and check in"],
      ["20:00", "Hoş geldin yemeği", "Welcome dinner", true],
      ["21:30", "Serbest zaman", "Free time"],
    ],
  },
  {
    d: "14",
    tr: { w: "Pazartesi", n: "1. gün", t: "Açılış ve ilk atölye", s: "YZİA'da tanışma, ardından Kurşunlu Han." },
    en: { w: "Monday", n: "Day 1", t: "Opening and first workshop", s: "Getting to know each other at YZİA, then Kurşunlu Han." },
    slots: [
      ["09:00", "Açılış ve hoş geldiniz", "Opening & welcome"],
      ["09:30", "Tanışma oyunları", "Icebreaker games"],
      ["10:30", "Proje ve hareketlilik tanıtımı", "Project and mobility presentation"],
      ["11:30", "YZİA tanıtımı: yürütülen YZ projeleri", "YZİA tour: AI projects in progress"],
      ["13:30", "YZ ile yaratıcı üretim atölyesi", "AI creative production workshop", true],
      ["17:00", "Kurşunlu Han ziyareti", "Kurşunlu Han visit"],
      ["20:15", "Youthpass değerlendirme grupları", "Youthpass reflection groups"],
    ],
  },
  {
    d: "15",
    tr: { w: "Salı", n: "2. gün", t: "Aigai", s: "Sabah antik kentte, öğleden sonra atölyede Aigai'yi yeniden kuruyoruz." },
    en: { w: "Tuesday", n: "Day 2", t: "Aigai", s: "Morning in the ancient city, afternoon rebuilding it in the workshop." },
    slots: [
      ["09:30", "Aigai Antik Kenti rehberli gezi", "Aigai Ancient City guided tour", true],
      ["14:00", "YZ atölyesi: Geçmişte Aigai", "AI workshop: Aigai in the past", true],
      ["16:00", "Ülke sunumları", "Country presentations"],
      ["20:15", "Youthpass değerlendirme grupları", "Youthpass reflection groups"],
    ],
  },
  {
    d: "16",
    tr: { w: "Çarşamba", n: "3. gün", t: "Manisa ve Spil Dağı", s: "Müze, Niobe efsanesi ve dağda bir gün." },
    en: { w: "Wednesday", n: "Day 3", t: "Manisa and Mount Spil", s: "The museum, the legend of Niobe and a day on the mountain." },
    slots: [
      ["09:00", "Manisa Müzesi", "Manisa Museum"],
      ["10:30", "Niobe'nin Ağlayan Kayası", "Niobe's Weeping Rock"],
      ["11:30", "Spil Dağı doğa yürüyüşü", "Mount Spil nature walk", true],
      ["15:00", "Ulu Cami ziyareti", "Ulu Mosque visit"],
      ["16:00", "Şehir merkezi, serbest zaman", "City centre, free time"],
      ["20:15", "Youthpass değerlendirme grupları", "Youthpass reflection groups"],
    ],
  },
  {
    d: "17",
    tr: { w: "Perşembe", n: "4. gün", t: "Sardes", s: "Lidya'nın başkentinden sanal müzeye." },
    en: { w: "Thursday", n: "Day 4", t: "Sardis", s: "From the capital of Lydia to the virtual museum." },
    slots: [
      ["09:30", "Sardes Antik Kenti rehberli gezi", "Sardis Ancient City guided tour", true],
      ["14:00", "YZ ve VR atölyesi: Geçmişte Sardes", "AI & VR workshop: Sardis in the past", true],
      ["16:00", "VR sanal müze turu", "VR virtual museum tour"],
      ["20:15", "Youthpass değerlendirme grupları", "Youthpass reflection groups"],
    ],
  },
  {
    d: "18",
    tr: { w: "Cuma", n: "5. gün", t: "Efes ve Şirince", s: "Celsus Kütüphanesi'nden köy sokaklarına." },
    en: { w: "Friday", n: "Day 5", t: "Ephesus and Şirince", s: "From the Library of Celsus to village lanes." },
    slots: [
      ["10:00", "Efes Antik Kenti rehberli gezi", "Ephesus Ancient City guided tour", true],
      ["13:45", "Şirince köy yürüyüşü", "Şirince village walk"],
      ["20:15", "Youthpass değerlendirme grupları", "Youthpass reflection groups"],
    ],
  },
  {
    d: "19",
    tr: { w: "Cumartesi", n: "6. gün", t: "İzmir ve kapanış", s: "Şehirde bir gün, akşam sertifikalar." },
    en: { w: "Saturday", n: "Day 6", t: "İzmir and closing", s: "A day in the city, certificates in the evening." },
    slots: [
      ["09:30", "Konak Meydanı ve Saat Kulesi", "Konak Square & Clock Tower"],
      ["10:30", "Kemeraltı Çarşısı", "Kemeraltı Bazaar"],
      ["14:00", "Tarihi Asansör", "Historical Elevator"],
      ["15:00", "Kordon ve Alsancak", "Kordon & Alsancak"],
      ["18:00", "Son değerlendirme ve anı videosu", "Final evaluation & memory video"],
      ["19:30", "Kapanış: sertifikalar ve veda yemeği", "Closing: certificates & farewell dinner", true],
    ],
  },
  {
    d: "20",
    tr: { w: "Pazar", n: "7. gün", t: "Görüşmek üzere", s: "Kahvaltı ve dönüş. Bir sonraki durak Roma." },
    en: { w: "Sunday", n: "Day 7", t: "See you soon", s: "Breakfast and departures. Next stop: Rome." },
    slots: [
      ["", "Kahvaltı ve otelden çıkış", "Breakfast & check-out"],
      ["", "Ekiplerin dönüşü", "Teams travel home"],
    ],
  },
];

/** Mobility window in UTC (Türkiye is UTC+3): 13 Dec 00:00 to 21 Dec 00:00 local. */
export const MOBILITY_START = Date.UTC(2026, 11, 12, 21);
export const MOBILITY_END = Date.UTC(2026, 11, 20, 21);
/** Welcome dinner, 13 Dec 20:00 local: the countdown target. */
export const WELCOME_DINNER = Date.UTC(2026, 11, 13, 17);

const DAY_MS = 864e5;

/** Index of the programme day to open first: today during the mobility, otherwise the first day. */
export function currentDayIndex(now: number): number {
  if (now < MOBILITY_START || now >= MOBILITY_END) return 0;
  return Math.min(Math.floor((now - MOBILITY_START) / DAY_MS), PROGRAMME.length - 1);
}

export function daysUntilStart(now: number): number {
  return Math.ceil((MOBILITY_START - now) / DAY_MS);
}
