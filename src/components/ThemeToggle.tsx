"use client";

import { useLayoutEffect } from "react";
import { focusRing } from "./ui";

type Theme = "light" | "dark";

function systemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function storedTheme(): Theme | null {
  try {
    const t = localStorage.getItem("theme");
    return t === "light" || t === "dark" ? t : null;
  } catch {
    return null;
  }
}

/**
 * Switches between the light and dark themes and remembers the choice. The inline script in
 * layout.tsx applies it before the first paint; the button's icon and label switch with CSS
 * (the dark: variant), so the server and browser render the same markup.
 */
export default function ThemeToggle() {
  // React's dev-mode remount resets <html> attributes, so re-apply the theme. No-op in production.
  useLayoutEffect(() => {
    document.documentElement.setAttribute("data-theme", storedTheme() ?? systemTheme());
  }, []);

  const toggle = () => {
    const next: Theme = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage unavailable (private mode): the switch still works for this visit
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={`grid size-9 place-items-center rounded-sm text-ink transition-colors hover:bg-ink/5 ${focusRing}`}
    >
      {/* Moon in the light theme, sun in the dark one; only the visible one is announced */}
      <span className="dark:hidden">
        <svg aria-hidden viewBox="0 0 20 20" className="size-5" fill="currentColor">
          <path d="M15.5 12.6A6.5 6.5 0 0 1 7.4 4.5a.6.6 0 0 0-.8-.7A7.5 7.5 0 1 0 16.2 13.4a.6.6 0 0 0-.7-.8Z" />
        </svg>
        <span className="sr-only">Switch to dark theme</span>
      </span>
      <span className="hidden dark:block">
        <svg aria-hidden viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <circle cx="10" cy="10" r="3.4" fill="currentColor" stroke="none" />
          <path d="M10 1.8v2M10 16.2v2M1.8 10h2M16.2 10h2M4.2 4.2l1.4 1.4M14.4 14.4l1.4 1.4M4.2 15.8l1.4-1.4M14.4 5.6l1.4-1.4" />
        </svg>
        <span className="sr-only">Switch to light theme</span>
      </span>
    </button>
  );
}
