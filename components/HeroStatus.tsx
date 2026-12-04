"use client";

import { useEffect, useState } from "react";
import { Bi } from "./Bi";
import { MOBILITY_END, MOBILITY_START, daysUntilStart } from "@/lib/programme";
import { useNow } from "./useNow";

/** Counts from 0 up to `target` once, after the intro has played (skipped for reduced motion). */
function useCountUp(target: number | null): number | null {
  const [shown, setShown] = useState<number | null>(null);
  useEffect(() => {
    if (target === null) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || target <= 1) {
      const id = requestAnimationFrame(() => setShown(target));
      return () => cancelAnimationFrame(id);
    }
    const t0 = performance.now();
    let id = 0;
    const step = (t: number) => {
      const p = Math.max(0, Math.min(1, (t - t0 - 1500) / 1200));
      setShown(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [target]);
  return shown;
}

/** The gold pill in the hero: days to go, current day, or "completed". */
export function HeroStatus() {
  const now = useNow(60_000);
  const daysLeft = now !== null && now < MOBILITY_START ? daysUntilStart(now) : null;
  const shown = useCountUp(daysLeft);

  let content: React.ReactNode = (
    <>
      <b className="num">13–20</b> <Bi tr="Aralık 2026 · Manisa" en="December 2026 · Manisa" />
    </>
  );
  if (now !== null && daysLeft !== null) {
    content = (
      <>
        <b className="num">{shown ?? 0}</b>{" "}
        <Bi tr="gün kaldı · 13 Aralık, Manisa" en="days to go · 13 December, Manisa" />
      </>
    );
  } else if (now !== null && now < MOBILITY_END) {
    const k = Math.floor((now - MOBILITY_START) / 864e5);
    content = (
      <>
        <Bi tr="Şu an Manisa'dayız" en="We are in Manisa now" /> ·{" "}
        <b className="num">
          <Bi tr={`${k}. gün`} en={`Day ${k}`} />
        </b>
      </>
    );
  } else if (now !== null) {
    content = <Bi tr="Türkiye ayağı tamamlandı · 13–20 Aralık" en="Türkiye mobility completed · 13–20 December" />;
  }

  return (
    <span className="pill live" id="cd">
      {content}
    </span>
  );
}
