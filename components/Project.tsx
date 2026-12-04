import { Bi } from "./Bi";
import { Divider } from "./shared";

const PILLARS = [
  {
    n: "i",
    title: ["Sorun", "The problem"],
    text: [
      "Bu kuşak çevrimiçi yaşıyor, çoğunlukla tüketici olarak. Etrafımızdaki antik kalıntıların ise yanından geçip gidiyoruz.",
      "This generation lives online, mostly as consumers. The ruins around us are something we just walk past.",
    ],
  },
  {
    n: "ii",
    title: ["Fikrimiz", "Our idea"],
    text: [
      "Antik kentlere kendimiz gidiyoruz ve onları yapay zekâ ve sanal gerçeklikle yeniden hayata döndürüyoruz.",
      "We go to the ancient cities ourselves and bring them back to life with AI and VR.",
    ],
  },
  {
    n: "iii",
    title: ["Geride bıraktığımız", "What we leave behind"],
    text: [
      "Birlikte kurduğumuz, herkese açık bir sanal müze. Mirasın yerine teknolojiyi koymuyoruz; onu yaşatmanın araçlarını gençlere veriyoruz.",
      "A virtual museum, built together and open to everyone. Not replacing heritage with technology, but giving young people the tools to keep it alive.",
    ],
  },
] as const;

const GOALS = [
  {
    icon: <path d="M12 15h.01M22 15h.01M13 20c2 1.5 6 1.5 8 0M17 9V5M14 5h6" />,
    extra: <rect x="7" y="9" width="20" height="16" rx="3" />,
    title: ["Bireysel gelişim", "Personal growth"],
    text: ["Yapay zekâ okuryazarlığı, prompt yazımı, 3D modelleme, dijital hikâye anlatımı.", "AI literacy, prompting, 3D modelling and digital storytelling."],
  },
  {
    icon: <path d="M6 17h22M17 6c3.5 3.5 3.5 18.5 0 22M17 6c-3.5 3.5-3.5 18.5 0 22" />,
    extra: <circle cx="17" cy="17" r="11" />,
    title: ["Kültürlerarası öğrenme", "Intercultural learning"],
    text: ["Üç ülkeden gençler aynı ekipte, ortak dil İngilizce.", "Young people from three countries in one team, working in English."],
  },
  {
    icon: <path d="M6 28h22M8 28V14M14 28V14M20 28V14M26 28V14M5 14l12-8 12 8z" />,
    extra: null,
    title: ["Aktif yurttaşlık", "Active citizenship"],
    text: ["Kültürel mirası korumayı kendi işi olarak gören gençler.", "Young people who see protecting heritage as their own job."],
  },
  {
    icon: <path d="M4 17s5-8 13-8 13 8 13 8-5 8-13 8S4 17 4 17z" />,
    extra: <circle cx="17" cy="17" r="4" />,
    title: ["Dijital farkındalık", "Digital awareness"],
    text: ["Dijital çağın fırsatlarını ve risklerini, etik ve veri korumayı tartışmak.", "The opportunities and risks of the digital age, ethics and data protection."],
  },
];

const STAGES = [
  {
    n: "i",
    date: ["7 Aralık 2026", "7 December 2026"],
    title: ["Çevrimiçi hazırlık", "Online preparation"],
    text: [
      "Ekiplerin tanıştığı oturum: üç antik kent, projede yapay zekâ ve VR, yolculuk brifingi.",
      "The teams meet online: three ancient cities, AI and VR in the project, travel briefing.",
    ],
  },
  {
    n: "ii",
    now: true,
    date: ["13–20 Aralık 2026", "13–20 December 2026"],
    title: ["Türkiye · Manisa", "Türkiye · Manisa"],
    text: [
      "Aigai, Sardes ve Efes'te arazi; MCBÜ Yapay Zekâ ve İnovasyon Atölyesi'nde üretim.",
      "Fieldwork at Aigai, Sardis and Ephesus; production at the MCBÜ AI and Innovation Workshop.",
    ],
  },
  {
    n: "iii",
    date: ["2027", "2027"],
    title: ["İtalya · Roma", "Italy · Rome"],
    text: [
      "Sanal müzenin tamamlandığı ikinci hareketlilik. Tarihler açıklanacak.",
      "The second mobility, where the virtual museum is completed. Dates to be announced.",
    ],
  },
];

export function Project() {
  return (
    <section className="sec project" id="proje">
      <div className="ghost-img" aria-hidden="true" />
      <canvas id="stars" aria-hidden="true" />
      <div className="wrap">
        <div className="head">
          <div className="eyebrow"><Bi tr="Proje" en="The project" /></div>
          <h2>
            <Bi tr={<>Antik kentler <em>konuşabilseydi?</em></>} en={<>What if ancient cities <em>could talk?</em></>} />
          </h2>
          <Divider />
          <p className="intro">
            <Bi
              tr="Türkiye, İtalya ve Kuzey Makedonya'dan gençler antik kentleri yerinde geziyor, sonra onları yapay zekâ, 3D ve sanal gerçeklikle yeniden canlandırıyor."
              en="Young people from Türkiye, Italy and North Macedonia walk through ancient cities on site, then bring them back to life with AI, 3D and virtual reality."
            />
          </p>
        </div>
        <div className="three">
          {PILLARS.map((p) => (
            <div key={p.n}>
              <span className="n">{p.n}</span>
              <h3><Bi tr={p.title[0]} en={p.title[1]} /></h3>
              <p><Bi tr={p.text[0]} en={p.text[1]} /></p>
            </div>
          ))}
        </div>
        <div className="goals">
          {GOALS.map((g) => (
            <div className="goal" key={g.title[0]}>
              <svg viewBox="0 0 34 34" fill="none" stroke="currentColor" strokeWidth="1.4">
                {g.extra}
                {g.icon}
              </svg>
              <h4><Bi tr={g.title[0]} en={g.title[1]} /></h4>
              <p><Bi tr={g.text[0]} en={g.text[1]} /></p>
            </div>
          ))}
        </div>

        <div className="stages" id="asamalar">
          {STAGES.map((s) => (
            <div className={s.now ? "stage now" : "stage"} key={s.n}>
              <div className="dot">{s.n}</div>
              <div className="d">{s.date[0] === s.date[1] ? s.date[0] : <Bi tr={s.date[0]} en={s.date[1]} />}</div>
              <h3>{s.title[0] === s.title[1] ? s.title[0] : <Bi tr={s.title[0]} en={s.title[1]} />}</h3>
              <p><Bi tr={s.text[0]} en={s.text[1]} /></p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

type Stop = {
  day: number;
  photo?: string;
  tall?: boolean;
  label: [string, string];
  name: [string, string];
  text: [string, string];
};

const ROUTE: Stop[] = [
  {
    day: 15, photo: "aigai_night.jpg", label: ["2. gün · 15 Aralık", "Day 2 · 15 December"], name: ["Aigai", "Aigai"],
    text: [
      "Yunt Dağı'nda, üç katlı antik çarşısıyla bir Aiolis kenti. Öğleden sonra: \"Geçmişte Aigai\" atölyesi.",
      "An Aeolian city on Mount Yunt with a three-storey market. Afternoon: the \"Aigai in the past\" workshop.",
    ],
  },
  {
    day: 16, label: ["3. gün · 16 Aralık", "Day 3 · 16 December"], name: ["Manisa", "Manisa"],
    text: ["Manisa Müzesi, Niobe'nin Ağlayan Kayası ve karlı Spil Dağı'nda yürüyüş.", "Manisa Museum, Niobe's Weeping Rock and a walk on snowy Mount Spil."],
  },
  {
    day: 17, photo: "sardes_night.jpg", label: ["4. gün · 17 Aralık", "Day 4 · 17 December"], name: ["Sardes", "Sardis"],
    text: ["Lidya'nın başkenti, ilk sikkelerin basıldığı yer. Akşamüstü VR atölyesi.", "Capital of Lydia, where the first coins were struck. VR workshop in the afternoon."],
  },
  {
    day: 18, photo: "celsus_night.jpg", tall: true, label: ["5. gün · 18 Aralık", "Day 5 · 18 December"], name: ["Efes", "Ephesus"],
    text: ["Celsus Kütüphanesi, UNESCO Dünya Mirası. Dönüşte Şirince köyü.", "The Library of Celsus, a UNESCO World Heritage site. Şirince village on the way back."],
  },
  {
    day: 19, label: ["6. gün · 19 Aralık", "Day 6 · 19 December"], name: ["İzmir", "İzmir"],
    text: [
      "Saat Kulesi, Kemeraltı, Tarihi Asansör, Kordon. Akşam kapanış ve sertifikalar.",
      "Clock Tower, Kemeraltı, the Historical Elevator, the Kordon. Closing and certificates in the evening.",
    ],
  },
  {
    day: 27, photo: "colosseum_night.jpg", label: ["İkinci hareketlilik · 2027", "Second mobility · 2027"], name: ["Roma", "Rome"],
    text: ["Yolculuğun İtalya ayağı. Sanal müze burada tamamlanacak.", "The Italian leg. The virtual museum is completed here."],
  },
];

export function Route() {
  return (
    <section className="hgal" id="rota">
      <div className="hgal-pin">
        <div className="hgal-head wrap">
          <div>
            <div className="eyebrow"><Bi tr="Rota" en="Route" /></div>
            <h2>
              <Bi tr={<>Her taşın <em>bir hikâyesi var</em></>} en={<>Every stone <em>has a story</em></>} />
            </h2>
          </div>
          <p className="intro">
            <Bi
              tr="Gündüz antik kentleri yerinde geziyoruz, öğleden sonra atölyede onları yeniden kuruyoruz."
              en="By day we walk through the ancient cities; in the afternoon we rebuild them in the workshop."
            />
          </p>
        </div>
        <div className="hgal-track" id="track">
          {ROUTE.map((s) => (
            <article key={s.day} className={["hc", s.photo ? "photo" : "type", s.tall ? "tall" : ""].join(" ").trim()}>
              {s.photo && <div className="ph" style={{ backgroundImage: `url(/assets/${s.photo})` }} />}
              <span className="big num">{s.day}</span>
              <div className="cap">
                <div className="day"><Bi tr={s.label[0]} en={s.label[1]} /></div>
                <h3>{s.name[0] === s.name[1] ? s.name[0] : <Bi tr={s.name[0]} en={s.name[1]} />}</h3>
                <p><Bi tr={s.text[0]} en={s.text[1]} /></p>
              </div>
            </article>
          ))}
        </div>
        <div className="hgal-bar wrap">
          <span className="hgal-prog"><i id="hprog" /></span>
          <span className="hint"><Bi tr="Kaydırın" en="Scroll" /> →</span>
        </div>
      </div>
    </section>
  );
}
