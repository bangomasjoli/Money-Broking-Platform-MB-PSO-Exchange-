"use client";

import { useMemo, useState, type ReactNode } from "react";
import { TooltipProvider } from "@/components/v2/ui/tooltip";
import { V2RootContext, type V2RootContextValue, type V2Theme } from "@/hooks/v2/use-v2-root";
import { cn } from "@/lib/utils";

/**
 * The V2 scope boundary. Everything V2 renders — including portalled drawers, menus and tooltips — lives inside this
 * element, which carries the `.v2-root` class that app/v2/v2-theme.css scopes ALL V2 tokens to.
 *
 * Two jobs:
 *  1. Expose itself as the Radix portal `container` (see hooks/v2/use-v2-root.ts) so portalled UI inherits V2 tokens.
 *  2. Own the scoped theme. The `dark` class is applied to THIS element only; `<html>` and legacy routes are never
 *     modified. Theme is held in memory (no storage), so it resets on reload — a deliberate demonstration-grade choice.
 */
export function V2Root({ children }: { children: ReactNode }) {
  const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(null);
  const [theme, setTheme] = useState<V2Theme>("light");

  const value = useMemo<V2RootContextValue>(() => ({ portalContainer, theme, setTheme }), [portalContainer, theme]);

  return (
    <V2RootContext.Provider value={value}>
      <TooltipProvider>
        <div
          ref={setPortalContainer}
          data-v2-theme={theme}
          className={cn("v2-root min-h-svh font-sans antialiased", theme === "dark" && "dark")}
        >
          {children}
        </div>
      </TooltipProvider>
    </V2RootContext.Provider>
  );
}
