"use client";

import { useEffect, useState } from "react";
import LogoMark from "./LogoMark";
import ThemeToggle from "./ThemeToggle";
import { focusRing } from "./ui";

const LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
];

/**
 * Fixed to the top. Over the hero it's transparent and sits in the hero's empty top padding,
 * so the hero looks exactly as it did; once the page scrolls it gets a background and the name.
 */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Marks the section crossing the middle of the screen as the current one
  useEffect(() => {
    const sections = LINKS.map(({ id }) => document.getElementById(id)).filter((s) => s !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setCurrent(e.target.id);
          else if (e.target.id === "about" && e.boundingClientRect.top > 0) setCurrent(null); // back in the hero
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const solid = scrolled || menuOpen;
  const linkClass = (id: string) =>
    `font-medium transition-colors ${focusRing} ${
      current === id ? "text-ink underline decoration-accent decoration-2 underline-offset-[6px]" : "text-blue hover:text-ink"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "border-b border-ink/10 bg-ice/90 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav aria-label="Sections" className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-6">
        {/* The monogram is always there; the hero already shows the name in full,
            so the small one only fades in after scrolling (it stays readable by screen readers) */}
        <a href="#top" className={`flex items-center gap-2.5 ${focusRing}`}>
          <LogoMark className="h-6 w-auto text-blue dark:text-ink" />
          <span
            className={`font-display text-xl font-black text-ink transition-opacity duration-300 ${
              solid ? "opacity-100" : "opacity-0"
            }`}
          >
            Esther Nnakire
          </span>
        </a>

        <div className="flex items-center gap-2 md:gap-5">
          <ul className="hidden items-center gap-7 text-sm md:flex">
            {LINKS.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={current === id ? "location" : undefined} className={linkClass(id)}>
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <ThemeToggle />

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
            className={`-mr-2 rounded-sm px-2 py-1.5 text-sm font-semibold text-ink md:hidden ${focusRing}`}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      <ul id="mobile-menu" hidden={!menuOpen} className="border-t border-ink/10 px-6 pt-2 pb-4 md:hidden">
        {LINKS.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={() => setMenuOpen(false)}
              aria-current={current === id ? "location" : undefined}
              className={`block py-2.5 text-base ${linkClass(id)}`}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
