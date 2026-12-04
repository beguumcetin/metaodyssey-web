export const MUSEUM_URL = "https://beguumcetin.github.io/metaodyssey-vr/";
export const INSTAGRAM_URL = "https://www.instagram.com/metaodyssey.youth/";

export function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" />
    </svg>
  );
}

/** TR/EU flags, Turkish National Agency, "Co-funded by the EU". */
export function OfficialLogos({ className }: { className: string }) {
  return (
    <div className={className}>
      <img src="/assets/tr_eu_flag.svg" alt="Türkiye ve AB bayrakları" />
      <img className="ua" src="/assets/ua.png" alt="Türkiye Ulusal Ajansı" />
      <img src="/assets/eu_cofunded_white.svg" alt="Co-funded by the European Union" />
    </div>
  );
}

/** The four partner logos in gold-ringed circles. */
export function PartnerRounds({ short = false }: { short?: boolean }) {
  return (
    <div className="rounds" aria-label="Ortaklar">
      <span className="round full"><img src="/assets/r_stem.png" alt="STEM Eğitimcileri Derneği" /></span>
      <span className="round full"><img src="/assets/r_mcbu.png" alt={short ? "MCBÜ" : "Manisa Celal Bayar Üniversitesi"} /></span>
      <span className="round"><img src="/assets/echoes_logo.svg" alt="Echoes Cooperation" /></span>
      <span className="round full"><img src="/assets/r_ekozhivot.png" alt="Eko-Zhivot" /></span>
    </div>
  );
}

export function Divider() {
  return (
    <div className="divider">
      <i />
    </div>
  );
}
