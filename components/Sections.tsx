import { Bi } from "./Bi";
import { Journal, Programme } from "./Programme";
import { Divider, INSTAGRAM_URL, InstagramIcon, MUSEUM_URL, OfficialLogos, PartnerRounds } from "./shared";

export function ProgrammeSection() {
  return (
    <section className="sec program photo-sec" id="program" style={{ "--ph": "url(/assets/sardes_night.jpg)" } as React.CSSProperties}>
      <div className="wrap">
        <div className="head">
          <div className="eyebrow"><Bi tr="Program" en="Programme" /></div>
          <h2><Bi tr={<>Manisa&apos;da <em>bir hafta</em></>} en={<>A week <em>in Manisa</em></>} /></h2>
          <Divider />
        </div>
        <Programme />
        <p className="prog-note">
          <Bi
            tr="Tüm atölyeler MCBÜ Yapay Zekâ ve İnovasyon Atölyesi'nde (YZİA). Hava ve alan koşullarına göre program değişebilir."
            en="All workshops take place at the MCBÜ AI and Innovation Workshop (YZİA). The programme may change with weather or site conditions."
          />
        </p>
      </div>
    </section>
  );
}

const HALLS = [
  { name: ["Efes", "Ephesus"], where: ["Celsus Kütüphanesi'nin önünde", "In front of the Library of Celsus"] },
  { name: ["Sardes", "Sardis"], where: ["Artemis Tapınağı'nın sütunları arasında", "Among the columns of the Temple of Artemis"] },
  { name: ["Aigai", "Aigai"], where: ["Üç katlı çarşının içinde", "Inside the three-storey market"] },
];

export function Museum() {
  return (
    <section className="sec museum" id="muze">
      <div className="bg" aria-hidden="true" />
      <div className="wrap">
        <div>
          <div className="head">
            <div className="eyebrow"><Bi tr="Sanal müze" en="Virtual museum" /></div>
            <h2><Bi tr={<>Tarayıcıda açılan <em>bir müze</em></>} en={<>A museum that opens <em>in your browser</em></>} /></h2>
            <p className="intro">
              <Bi
                tr="Gezdiğimiz kentleri sanal bir müzede topluyoruz. Bilgisayardan, telefondan ya da VR gözlüğüyle gezilebilir. İlk salonlar açık; müze katılımcıların ürettikleriyle büyüyecek."
                en="We gather the cities we visit into a virtual museum you can walk through on a computer, a phone or a VR headset. The first halls are open; it will grow with what the participants create."
              />
            </p>
          </div>
          <div className="halls">
            {HALLS.map((h) => (
              <div className="hall" key={h.name[0]}>
                <b>{h.name[0] === h.name[1] ? h.name[0] : <Bi tr={h.name[0]} en={h.name[1]} />}</b>
                <span><Bi tr={h.where[0]} en={h.where[1]} /></span>
              </div>
            ))}
          </div>
          <div className="cta">
            <a className="btn primary" href={MUSEUM_URL} target="_blank" rel="noopener">
              <Bi tr="Müzeye gir" en="Enter the museum" /> ↗
            </a>
          </div>
        </div>
        <div className="arch" aria-hidden="true">
          <div className="ph" />
          <div className="lbl"><Bi tr="Tarayıcıda · telefonda · VR gözlüğüyle" en="Browser · phone · VR headset" /></div>
        </div>
      </div>
    </section>
  );
}

const PARTNERS = [
  {
    logo: "r_stem.png", full: true, alt: "STEM Eğitimcileri Derneği",
    role: ["Koordinatör · Türkiye", "Coordinator · Türkiye"], name: ["STEM Eğitimcileri Derneği", "STEM Educators Association"],
    text: [
      "2018'den beri STEM, yapay zekâ, astronomi ve iklim konularında 81 ildeki gönüllü ağıyla çalışıyor.",
      "Since 2018, working on STEM, AI, astronomy and climate through a volunteer network in all 81 provinces.",
    ],
    url: "https://stemegitimciler.org", host: "stemegitimciler.org",
  },
  {
    logo: "echoes_logo.svg", full: false, alt: "Echoes Cooperation",
    role: ["Ortak · İtalya", "Partner · Italy"], name: ["Echoes Cooperation", "Echoes Cooperation"],
    text: [
      "Kapsayıcı, sürdürülebilir ve barışçıl bir toplum için çalışan uluslararası gençlik kuruluşu.",
      "An international youth organisation working for an inclusive, sustainable and peaceful society.",
    ],
    url: "https://echoescooperation.com", host: "echoescooperation.com",
  },
  {
    logo: "r_ekozhivot.png", full: true, alt: "Eko-Zhivot",
    role: ["Ortak · Kuzey Makedonya", "Partner · North Macedonia"], name: ["Eko-Zhivot Kavadarci", "Eko-Zhivot Kavadarci"],
    text: [
      "Kavadarci merkezli çevre koruma derneği; Kuzey Makedonya ekibini getiriyor.",
      "An environmental association from Kavadarci, bringing the North Macedonian team.",
    ],
    url: "https://www.eko-zivot.org.mk", host: "eko-zivot.org.mk",
  },
  {
    logo: "r_mcbu.png", full: true, alt: "Manisa Celal Bayar Üniversitesi",
    role: ["Ev sahibi mekân", "Host venue"], name: ["Manisa Celal Bayar Üniversitesi", "Manisa Celal Bayar University"],
    text: [
      "Atölyeler üniversitenin Yapay Zekâ ve İnovasyon Atölyesi'nde (YZİA).",
      "Workshops run at the university's AI and Innovation Workshop (YZİA).",
    ],
    url: "https://www.mcbu.edu.tr", host: "mcbu.edu.tr",
  },
];

export function Partners() {
  return (
    <section className="sec photo-sec" id="ekip" style={{ "--ph": "url(/assets/aigai_night.jpg)" } as React.CSSProperties}>
      <div className="wrap">
        <div className="head">
          <div className="eyebrow"><Bi tr="Ortaklar" en="Partners" /></div>
          <h2><Bi tr={<>Üç ülke, <em>tek merak</em></>} en={<>Three countries, <em>one curiosity</em></>} /></h2>
          <Divider />
        </div>
        <div className="team">
          {PARTNERS.map((p) => (
            <div className="org" key={p.host}>
              <span className={p.full ? "round full" : "round"}><img src={`/assets/${p.logo}`} alt={p.alt} /></span>
              <div className="role"><Bi tr={p.role[0]} en={p.role[1]} /></div>
              <h3>{p.name[0] === p.name[1] ? p.name[0] : <Bi tr={p.name[0]} en={p.name[1]} />}</h3>
              <p><Bi tr={p.text[0]} en={p.text[1]} /></p>
              <a href={p.url} target="_blank" rel="noopener">{p.host}</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function JournalSection() {
  return (
    <section className="sec" id="gunluk">
      <div className="wrap">
        <div className="head">
          <div className="eyebrow"><Bi tr="Yolculuk günlüğü" en="Travel journal" /></div>
          <h2><Bi tr={<>Her akşam <em>bir sayfa</em></>} en={<>A page <em>every evening</em></>} /></h2>
          <Divider />
          <p className="intro">
            <Bi
              tr="Hareketlilik haftasında katılımcıların gün sonunda yazdığı kısa notlar burada yayımlanacak. İlk sayfa 13 Aralık akşamı."
              en="During the mobility week, short notes written by the participants at the end of each day will appear here. The first page goes up on the evening of 13 December."
            />
          </p>
        </div>
        <Journal />
      </div>
    </section>
  );
}

/* --i places each post in the fan, --a lifts the outer ones */
const FAN = [2.5, 1.5, 0.5, 0.5, 1.5, 2.5];

export function Instagram() {
  return (
    <section className="sec insta" id="instagram">
      <div className="wrap insta-grid">
        <div className="insta-copy">
          <div className="eyebrow">Instagram</div>
          <h2><Bi tr={<>Yolculuğu <em>canlı izleyin</em></>} en={<>Follow the journey <em>live</em></>} /></h2>
          <p className="intro">
            <Bi
              tr="Seyahat günlüğümüz, hazırlıklar ve hareketlilik haftasının her günü Instagram'da."
              en="Our travel journal, the preparations and every day of the mobility week, on Instagram."
            />
          </p>
          <a className="handle" href={INSTAGRAM_URL} target="_blank" rel="noopener">@metaodyssey.youth</a>
          <div className="cta" style={{ justifyContent: "flex-start" }}>
            <a className="btn primary" href={INSTAGRAM_URL} target="_blank" rel="noopener">
              <InstagramIcon /> <Bi tr="Takip et" en="Follow" />
            </a>
          </div>
        </div>
        <a className="fan" id="fan" href={INSTAGRAM_URL} target="_blank" rel="noopener" aria-label="Instagram gönderileri">
          {FAN.map((a, i) => (
            <img key={i} src={`/assets/ig${i + 1}.jpg`} alt="" style={{ "--i": i, "--a": a } as React.CSSProperties} />
          ))}
        </a>
      </div>
    </section>
  );
}

const CHECKS = [
  { b: ["16–25 yaş arası 21 genç", "21 young people aged 16–25"], rest: ["her ülkeden 7 kişi, her ekipte bir grup lideri", "7 from each country, each team with a group leader"] },
  { b: ["Çalışma dili İngilizce", "English is the working language"], rest: ["yapay zekâ ya da VR deneyimi gerekmiyor", "no prior AI or VR experience needed"] },
  { b: ["Üç aşamanın tamamı", "All three stages"], rest: ["çevrimiçi hazırlık, hareketlilik ve sonrasındaki yaygınlaştırma", "online preparation, the mobility and dissemination afterwards"] },
  { b: ["Her ülke ekibinde cinsiyet dengesi", "Gender balance in every national team"] },
  { b: ["Ulaşım, konaklama ve yemekler", "Travel, accommodation and meals"], rest: ["Erasmus+ kurallarına göre proje tarafından karşılanır", "covered by the project under Erasmus+ rules"] },
];

export function Participants() {
  return (
    <section className="sec" id="katil">
      <div className="wrap">
        <div className="head">
          <div className="eyebrow"><Bi tr="Katılımcılar" en="Participants" /></div>
          <h2><Bi tr={<>Kimler <em>katılıyor?</em></>} en={<>Who <em>takes part?</em></>} /></h2>
          <Divider />
        </div>
        <div className="join">
          <ul className="checks">
            {CHECKS.map((c) => (
              <li key={c.b[0]}>
                <span>
                  <b><Bi tr={c.b[0]} en={c.b[1]} /></b>
                  {c.rest && <> · <Bi tr={c.rest[0]} en={c.rest[1]} /></>}
                </span>
              </li>
            ))}
          </ul>
          <div className="doc">
            <h3><Bi tr="Haftanın programı" en="Programme of the week" /></h3>
            <p><Bi tr="13–20 Aralık programının yazdırılabilir hâli (İngilizce)." en="Printable programme for 13–20 December." /></p>
            <a className="btn primary" href="/docs/MetaOdyssey_Programme.pdf" target="_blank" rel="noopener">
              <Bi tr="Programı aç (PDF)" en="Open the programme (PDF)" />
            </a>
            <div className="yp">
              <b style={{ color: "var(--ivory)" }}>Youthpass</b> ·{" "}
              <Bi
                tr="Çevrimiçi aşamayı tamamlayıp hareketliliğe tam katılan herkes Avrupa genelinde tanınan Youthpass sertifikası alır."
                en="Everyone who completes the online phase and attends the full mobility receives a Youthpass certificate, recognised across Europe."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="bg" aria-hidden="true" />
      <div className="wrap">
        <img className="logo" src="/assets/metaodyssey_logo_dark.png" alt="MetaOdyssey" />
        <Divider />
        <PartnerRounds short />
        <OfficialLogos className="fofficial" />
        <p className="disc">
          <Bi
            tr="Avrupa Birliği tarafından finanse edilmiştir. Ancak burada yer alan görüş ve düşünceler yalnızca yazar(lar)a aittir ve Avrupa Birliği'nin veya Türkiye Ulusal Ajansı'nın görüşlerini yansıtmayabilir. Avrupa Birliği veya Türkiye Ulusal Ajansı bu görüş ve düşüncelerden sorumlu tutulamaz."
            en="Co-funded by the European Union. Views and opinions expressed are however those of the author(s) only and do not necessarily reflect those of the European Union or the Turkish National Agency. Neither the European Union nor the Turkish National Agency can be held responsible for them."
          />
        </p>
        <div className="meta">
          <span>
            <Bi tr="Proje no" en="Project No." /> <span className="num">2025-3-TR01-KA152-YOU-000382053</span>
          </span>
          <span>
            Instagram <a href={INSTAGRAM_URL} target="_blank" rel="noopener">@metaodyssey.youth</a> ·{" "}
            <a href="https://www.instagram.com/stemegt/" target="_blank" rel="noopener">@stemegt</a>
          </span>
          <span><a href="https://stemegitimciler.org" target="_blank" rel="noopener">stemegitimciler.org</a></span>
        </div>
        {/* Görsel kaynakları (CC BY-SA atfı; sitede bir "Hakkında/Künye" sayfasına konmalı): Celsus — Benh LIEU SONG (CC BY-SA 3.0); Efes panorama — Katanom (CC BY-SA 4.0); Aigai — Following Hadrian (CC BY-SA 2.0); Sardes — simonjenkins (CC BY-SA 2.0); Ionic capital — Mark Landon (CC BY 4.0); Colosseum — Diliff (CC BY-SA 2.5). Renkleri düzenlendi. */}
      </div>
    </footer>
  );
}
