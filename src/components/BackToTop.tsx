"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { focusRing } from "./ui";

// Three isometric cubes in a chevron pointing up, like the cubes in the 3D scenes
const CUBES = [
  { x: 8, y: 23, color: "text-blue" },
  { x: 20, y: 12, color: "text-accent" },
  { x: 32, y: 23, color: "text-blue" },
];

function Cube({ x, y }: { x: number; y: number }) {
  const top = `${x},${y - 8} ${x + 7},${y - 4} ${x},${y} ${x - 7},${y - 4}`;
  const left = `${x - 7},${y - 4} ${x},${y} ${x},${y + 8} ${x - 7},${y + 4}`;
  const right = `${x},${y} ${x + 7},${y - 4} ${x + 7},${y + 4} ${x},${y + 8}`;
  return (
    <>
      <polygon points={left} fill="currentColor" />
      <polygon points={right} fill="currentColor" />
      <polygon points={right} fill="black" fillOpacity={0.28} />
      <polygon points={top} fill="currentColor" />
      <polygon points={top} fill="white" fillOpacity={0.35} />
    </>
  );
}

/**
 * Floating button that appears once the hero is scrolled past. Its cubes drop in when it
 * appears, hop on hover or focus, and launch upward before the page scrolls back to the top.
 * On narrower screens, where it would sit over the text, it only shows while scrolling up.
 * It always steps aside for the footer, which has its own "Back to top" link.
 */
export default function BackToTop() {
  const [shown, setShown] = useState(false);
  const [launching, setLaunching] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const narrow = window.matchMedia("(max-width: 1279px)");
    let lastY = window.scrollY;
    let goingUp = false;
    let footerInView = false;

    const update = () => {
      const y = window.scrollY;
      // A few pixels of slack, so a jittery finger doesn't flicker it
      if (y < lastY - 4) goingUp = true;
      else if (y > lastY + 4) goingUp = false;
      if (Math.abs(y - lastY) > 4) lastY = y;

      const past = y > window.innerHeight * 0.8;
      const focused = document.activeElement === button.current;
      setShown(focused || (past && !footerInView && (goingUp || !narrow.matches)));
      if (!past) setLaunching(false);
    };

    const footer = document.querySelector("footer");
    const io = new IntersectionObserver(([entry]) => {
      footerInView = entry.isIntersecting;
      update();
    });
    if (footer) io.observe(footer);

    update();
    window.addEventListener("scroll", update, { passive: true });
    narrow.addEventListener("change", update);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", update);
      narrow.removeEventListener("change", update);
    };
  }, []);

  const goTop = () => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setLaunching(true);
    window.setTimeout(
      () => {
        window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" });
        // Keyboard users continue from the top of the page, not from a button that's gone
        document.getElementById("top")?.focus({ preventScroll: true });
      },
      still ? 0 : 280,
    );
  };

  // Mounted only while shown, so the drop-in plays each time it appears
  if (!shown) return null;

  return (
    <button
      ref={button}
      type="button"
      onClick={goTop}
      data-launch={launching}
      className={`to-top fixed right-3 bottom-3 z-40 grid size-12 place-items-center sm:right-5 sm:bottom-5 sm:size-14 rounded-sm border border-ink/15 bg-paper/90 backdrop-blur-sm transition-colors hover:border-ink/40 ${focusRing}`}
    >
      <span className="sr-only">Back to top</span>
      <svg aria-hidden viewBox="0 0 40 34" className="size-8 overflow-visible sm:size-10">
        {CUBES.map((cube, i) => (
          <g key={i} className={`to-top-cube ${cube.color}`} style={{ "--i": i } as CSSProperties}>
            <Cube x={cube.x} y={cube.y} />
          </g>
        ))}
      </svg>
    </button>
  );
}
