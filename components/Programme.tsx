"use client";

import { useState } from "react";
import { Bi } from "./Bi";
import { PROGRAMME, currentDayIndex } from "@/lib/programme";
import { useNow } from "./useNow";

/** Day tabs + the selected day's schedule. During the mobility it opens on today. */
export function Programme() {
  const [selected, setSelected] = useState<number | null>(null);
  const now = useNow(60_000);
  const active = selected ?? (now === null ? 0 : currentDayIndex(now));
  const day = PROGRAMME[active];

  return (
    <>
      <div className="days" role="tablist" id="days">
        {PROGRAMME.map((d, i) => (
          <button
            key={d.d}
            type="button"
            id={`day-${d.d}`}
            role="tab"
            aria-selected={i === active}
            onClick={() => setSelected(i)}
          >
            <b>{d.d}.12</b>
            <span>
              <Bi tr={d.tr.w} en={d.en.w} />
            </span>
          </button>
        ))}
      </div>
      {/* the keyed children remount on every day change, replaying the slide-in */}
      <div className="dayview swap" id="dayview" role="tabpanel">
        <div className="dayhead" key={`h${active}`}>
          <div className="n">
            <Bi tr={day.tr.n} en={day.en.n} /> · <span className="num">{day.d}</span> <Bi tr="Aralık" en="December" />
          </div>
          <h3>
            <Bi tr={day.tr.t} en={day.en.t} />
          </h3>
          <p>
            <Bi tr={day.tr.s} en={day.en.s} />
          </p>
        </div>
        <ul className="slots" key={`s${active}`}>
          {day.slots.map(([time, tr, en, hl], k) => (
            <li key={k} style={{ animationDelay: `${0.05 + k * 0.045}s` }}>
              <time>{time || "—"}</time>
              <span className={hl ? "hl" : ""}>
                <Bi tr={tr} en={en} />
                {hl && (
                  <span className="star" aria-hidden="true">
                    ✦
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

/** Journal strip: one card per programme day, filled in during the mobility. */
export function Journal() {
  return (
    <div className="journal" id="journal">
      {PROGRAMME.map((d) => (
        <div className="entry" key={d.d}>
          <div className="d">{d.d}.12</div>
          <div className="t">
            <Bi tr={d.tr.t} en={d.en.t} />
          </div>
          <div className="s">
            <Bi tr="Yakında" en="Coming soon" />
          </div>
        </div>
      ))}
    </div>
  );
}
