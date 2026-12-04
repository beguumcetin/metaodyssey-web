"use client";

import { useSyncExternalStore } from "react";

/**
 * Current time, ticking every `intervalMs`. Returns null during server
 * rendering and hydration, so date-dependent text is filled in on the client only.
 */
export function useNow(intervalMs: number): number | null {
  return useSyncExternalStore(
    (onChange) => {
      const id = setInterval(onChange, intervalMs);
      return () => clearInterval(id);
    },
    () => Math.floor(Date.now() / intervalMs) * intervalMs,
    () => null,
  );
}
