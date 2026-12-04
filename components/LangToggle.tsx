"use client";

import { useSyncExternalStore } from "react";
import { LANG_STORAGE_KEY } from "@/lib/bootScripts";

type Lang = "tr" | "en";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-lang"] });
  return () => observer.disconnect();
}

const readLang = (): Lang => (document.documentElement.dataset.lang === "en" ? "en" : "tr");

function setLang(lang: Lang) {
  document.documentElement.dataset.lang = lang;
  document.documentElement.lang = lang;
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {}
}

export function LangToggle() {
  const lang = useSyncExternalStore(subscribe, readLang, () => "tr" as Lang);
  return (
    <div className="lang" role="group" aria-label="Dil / Language">
      {(["tr", "en"] as const).map((l) => (
        <button key={l} type="button" id={`lang-${l}`} data-l={l} aria-pressed={lang === l} onClick={() => setLang(l)}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

