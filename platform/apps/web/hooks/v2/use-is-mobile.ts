"use client";

import { useSyncExternalStore } from "react";

/** Below this width the V2 sidebar becomes a drawer. Matches Tailwind's `md` breakpoint (768px). */
export const V2_MOBILE_BREAKPOINT = 768;

const QUERY = `(max-width: ${V2_MOBILE_BREAKPOINT - 1}px)`;

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

function getSnapshot(): boolean {
  return window.matchMedia(QUERY).matches;
}

/** No `window` during SSR: render the desktop structure first, then correct on the client. */
function getServerSnapshot(): boolean {
  return false;
}

/**
 * `true` below 768px.
 *
 * Adapted from the official shadcn `use-mobile` hook. The official version reads the viewport inside `useEffect` and
 * calls `setState`, which this repository's `react-hooks/set-state-in-effect` lint rule rejects; this version uses
 * `useSyncExternalStore` — the same pattern as `lib/use-is-lg-up.ts` — so there is no effect-body `setState`.
 */
export function useIsMobile(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
