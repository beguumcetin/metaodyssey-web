import { Bi } from "./Bi";
import { HeroStatus } from "./HeroStatus";
import { LangToggle } from "./LangToggle";
import { MUSEUM_URL, INSTAGRAM_URL, PartnerRounds, OfficialLogos, InstagramIcon } from "./shared";

export function Header() {
  return (
    <header className="top">
      <div className="wrap">
        <a className="brand" href="#top" aria-label="MetaOdyssey">
          <img src="/assets/metaodyssey_logo_dark.png" alt="MetaOdyssey" />
        </a>
        <nav className="nav" aria-label="Bölümler">
          <a href="#proje"><Bi tr="Proje" en="Project" /></a>
          <a href="#rota"><Bi tr="Rota" en="Route" /></a>
          <a href="#program"><Bi tr="Program" en="Programme" /></a>
          <a href="#muze"><Bi tr="Sanal müze" en="Virtual museum" /></a>
          <a href="#ekip"><Bi tr="Ortaklar" en="Partners" /></a>
          <a href="#katil"><Bi tr="Katılımcılar" en="Participants" /></a>
          <a className="ig-nav" href={INSTAGRAM_URL} target="_blank" rel="noopener" aria-label="Instagram @metaodyssey.youth">
            <InstagramIcon />
          </a>
        </nav>
        <LangToggle />
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <div className="hero-pin" id="heropin">
      <section className="hero">
        <div className="bg" role="img" aria-label="Efes, Celsus Kütüphanesi, gece" />
        <canvas id="dust" aria-hidden="true" />
        <OfficialLogos className="wrap official" />
        <div className="wrap hero-body">
          <div className="kicker">Erasmus+ · KA152-YOU</div>
          <h1>
            <img src="/assets/metaodyssey_logo_dark.png" alt="MetaOdyssey" />
          </h1>
          <div className="divider"><i /></div>
          <p className="subtitle">
            <Bi
              tr="Antik Mirası Yeniden Keşfetmek ve Dijital Çağda Kültürlerarası Diyaloğu Güçlendirmek"
              en="Rediscovering Ancient Heritage and Fostering Intercultural Dialogue in the Digital Era"
            />
          </p>
          <p className="tagline">
            <Bi tr="Dijital geleceği gençler şekillendiriyor" en="Youth shaping the digital future" />
          </p>
          <div className="when">
            <HeroStatus />
            <span className="pill">
              <b className="num">21</b> <Bi tr="genç" en="young people" /> · <b className="num">3</b> <Bi tr="ülke" en="countries" />
            </span>
          </div>
          <div className="cta">
            <a className="btn primary" href="#program"><Bi tr="Haftanın programı" en="See the week" /></a>
            <a className="btn ghost" href={MUSEUM_URL} target="_blank" rel="noopener">
              <Bi tr="Sanal müzeyi gez" en="Visit the virtual museum" /> ↗
            </a>
          </div>
        </div>
        <PartnerRounds />
      </section>
    </div>
  );
}

const CITIES = ["Aigai", "Sardes", "Efes", "Manisa", "İzmir", "Roma"];
const WORDS = ["Türkiye", "Italia", "Македонија", "Erasmus+", "AI · VR · 3D"];

export function Marquee() {
  // each row is doubled so the scroll loops seamlessly
  return (
    <div className="marquee" aria-hidden="true">
      <div className="mrow">
        <div className="mtrack" data-dir="1">
          {[...CITIES, ...CITIES].map((c, i) => (
            <MarqueeItem key={i} text={c} mark="✦" />
          ))}
        </div>
      </div>
      <div className="mrow alt">
        <div className="mtrack" data-dir="-1">
          {[...WORDS, ...WORDS].map((w, i) => (
            <MarqueeItem key={i} text={w} mark="◆" />
          ))}
        </div>
      </div>
    </div>
  );
}

function MarqueeItem({ text, mark }: { text: string; mark: string }) {
  return (
    <>
      <span>{text}</span>
      <i>{mark}</i>
    </>
  );
}
