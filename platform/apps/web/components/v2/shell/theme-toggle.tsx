"use client";

import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useV2Theme } from "@/hooks/v2/use-v2-root";

/**
 * Light/dark switch, scoped to V2. It toggles the `dark` class on the `.v2-root` element only (see v2-root.tsx);
 * the document element and legacy routes are untouched. A toggle button: stable accessible name ("Dark theme") with
 * `aria-pressed` carrying the state, rather than a label that flips.
 */
export function ThemeToggle() {
  const { theme, setTheme } = useV2Theme();
  const dark = theme === "dark";

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-pressed={dark}
      onClick={() => setTheme(dark ? "light" : "dark")}
    >
      {dark ? <Moon aria-hidden="true" /> : <Sun aria-hidden="true" />}
      <span className="sr-only">Dark theme</span>
    </Button>
  );
}
