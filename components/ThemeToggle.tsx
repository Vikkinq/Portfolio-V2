"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";
const storageKey = "portfolio-theme";
function getTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => (typeof document === "undefined" ? "light" : getTheme()));

  useEffect(() => {
    const timer = window.setTimeout(() => setTheme(getTheme()), 0);
    return () => window.clearTimeout(timer);
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    const nextTheme: Theme = getTheme() === "dark" ? "light" : "dark";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduceMotion) root.setAttribute("data-theme-transition", "");
    root.dataset.theme = nextTheme;
    try {
      window.localStorage.setItem(storageKey, nextTheme);
    } catch {
      // The current page can still use the selected theme when storage is unavailable.
    }
    setTheme(nextTheme);

    if (!reduceMotion) window.setTimeout(() => root.removeAttribute("data-theme-transition"), 220);
  }

  const nextThemeLabel = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      suppressHydrationWarning
      aria-label={`Switch to ${nextThemeLabel} mode`}
      title={`Switch to ${nextThemeLabel} mode`}
      className="absolute right-0 top-2 grid size-10 place-items-center rounded-lg border border-line bg-soft text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <Moon className="theme-icon theme-icon-moon absolute size-4" aria-hidden="true" />
      <Sun className="theme-icon theme-icon-sun absolute size-4" aria-hidden="true" />
    </button>
  );
}
