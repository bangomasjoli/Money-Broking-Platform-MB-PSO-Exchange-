"use client";

import { createContext, useContext } from "react";

export type V2Theme = "light" | "dark";

export interface V2RootContextValue {
  /**
   * The V2 root element, or `null` until it has mounted. Radix portals are given this as their `container` so that
   * portalled UI (drawer, menu, tooltip) renders INSIDE `.v2-root` and inherits the scoped V2 tokens, instead of
   * being appended to `document.body` where the V2 tokens do not apply.
   */
  portalContainer: HTMLElement | null;
  theme: V2Theme;
  setTheme: (theme: V2Theme) => void;
}

export const V2RootContext = createContext<V2RootContextValue | null>(null);

function useV2RootContext(): V2RootContextValue {
  const ctx = useContext(V2RootContext);
  if (!ctx) throw new Error("V2 root context is missing: render inside <V2Root>.");
  return ctx;
}

/** The element portalled V2 components must mount into. `undefined` lets Radix fall back to `document.body`. */
export function useV2PortalContainer(): HTMLElement | undefined {
  return useV2RootContext().portalContainer ?? undefined;
}

/** Scoped V2 theme. Changing it never touches the document element or any legacy route. */
export function useV2Theme(): Pick<V2RootContextValue, "theme" | "setTheme"> {
  const { theme, setTheme } = useV2RootContext();
  return { theme, setTheme };
}
