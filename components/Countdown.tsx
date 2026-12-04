"use client";

import { Bi } from "./Bi";
import { MOBILITY_END, WELCOME_DINNER } from "@/lib/programme";
import { useNow } from "./useNow";

const pad = (n: number) => String(n).padStart(2, "0");

const UNITS = [
  { key: "d", tr: "gün", en: "days" },
  { key: "h", tr: "saat", en: "hours" },
  { key: "m", tr: "dakika", en: "minutes" },
  { key: "s", tr: "saniye", en: "seconds" },
] as const;

function split(ms: number) {
  let t = Math.max(0, Math.floor(ms / 1000));
  const d = Math.floor(t / 86400);
  t %= 86400;
  return { d: pad(d), h: pad(Math.floor(t / 3600)), m: pad(Math.floor((t % 3600) / 60)), s: pad(t % 60) };
}

const STATS = [
  { to: 21, tr: "genç", en: "young people" },
  { to: 3, tr: "ülke", en: "countries" },
  { to: 3, tr: "antik kent", en: "ancient cities" },
  { to: 7, tr: "gün", en: "days" },
  { to: 1, tr: "sanal müze", en: "virtual museum" },
];

/** Flip-card countdown to the welcome dinner; switches to a status line once it has started. */
export function Countdown() {
  const now = useNow(1000);
  const started = now !== null && now >= WELCOME_DINNER;
  const parts = now === null ? { d: "00", h: "00", m: "00", s: "00" } : split(WELCOME_DINNER - now);

  return (
    <section className="countdown" id="sayac" aria-label="Geri sayım">
      <div className="cd-bg" aria-hidden="true" />
      <div className="wrap">
        <div className="eyebrow" id="cd-eyebrow">
          {!started ? (
            <Bi tr="Manisa'ya kalan" en="Until Manisa" />
          ) : now < MOBILITY_END ? (
            <Bi tr="Şu an Manisa'dayız" en="We are in Manisa now" />
          ) : (
            <Bi tr="Türkiye ayağı tamamlandı" en="Türkiye mobility completed" />
          )}
        </div>
        {!started && (
          <div className="flip" id="flip">
            {UNITS.map((u, i) => (
              <Unit key={u.key} index={i} value={parts[u.key]} unit={u} />
            ))}
          </div>
        )}
        <p className="cd-note" id="cd-note">
          {!started ? (
            <Bi
              tr="13 Aralık 2026, Pazar · Hoş geldin yemeği 20:00"
              en="Sunday, 13 December 2026 · Welcome dinner at 20:00"
            />
          ) : (
            <Bi tr="Günlük ve Instagram'dan takip edin" en="Follow along in the journal and on Instagram" />
          )}
        </p>
        <div className="stats">
          {STATS.map((s) => (
            <div key={s.tr}>
              <b className="num" data-to={s.to}>
                {s.to}
              </b>
              <Bi tr={s.tr} en={s.en} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Unit({ index, value, unit }: { index: number; value: string; unit: (typeof UNITS)[number] }) {
  return (
    <>
      {index > 0 && <i className="colon">:</i>}
      <div className="unit">
        <div className="cards" data-u={unit.key}>
          {/* key = value remounts the digit, which replays the flip animation */}
          <span key={value} className="flipping">
            {value}
          </span>
        </div>
        <small>
          <Bi tr={unit.tr} en={unit.en} />
        </small>
      </div>
    </>
  );
}
