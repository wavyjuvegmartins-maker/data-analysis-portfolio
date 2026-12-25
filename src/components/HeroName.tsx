"use client";

import { useEffect, useRef, type CSSProperties } from "react";

// Every letter has its own "noise" position: a height and tilt it starts from on load, and is
// pulled back toward when a pointer comes near. Fixed values keep server and client in step.
function noise(i: number) {
  return {
    y: (((i * 53) % 17) - 8) * 0.11, // em
    r: (((i * 29) % 11) - 5) * 3, // deg
    delay: 150 + ((i * 7) % 13) * 50, // ms, shuffled landing order on load
  };
}

const REACH = 1.1; // how far the pointer's pull reaches, in multiples of the font size
const STRENGTH = 0.55; // how far toward its noise position a letter goes under the pointer
const EASE = 12; // how quickly letters follow (higher is snappier)

/**
 * The name as a headline that scatters like noise on load, settles into place, and scatters
 * again locally under a mouse or finger. Screen readers get the plain name.
 */
export default function HeroName({ lines, label, className = "" }: { lines: string[]; label: string; className?: string }) {
  const root = useRef<HTMLHeadingElement>(null);
  const letters = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const h1 = root.current;
    if (!h1 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const spans = letters.current.filter((s): s is HTMLSpanElement => s !== null);
    const offsets = spans.map((_, i) => noise(i));
    const now = spans.map(() => ({ y: 0, r: 0 }));
    let centres: { x: number; y: number }[] = [];
    let fontPx = 0;
    let pointer: { x: number; y: number } | null = null; // relative to the headline
    let frame = 0;
    let last = 0;

    // Letter centres relative to the headline, measured on the un-transformed outer spans
    const measure = () => {
      const box = h1.getBoundingClientRect();
      fontPx = parseFloat(getComputedStyle(h1).fontSize);
      centres = spans.map((s) => {
        const b = (s.parentElement ?? s).getBoundingClientRect();
        return { x: b.left - box.left + b.width / 2, y: b.top - box.top + b.height / 2 };
      });
    };

    const tick = (t: number) => {
      const dt = Math.min((t - last) / 1000, 0.05);
      last = t;
      const follow = 1 - Math.exp(-EASE * dt);
      let moving = false;
      spans.forEach((span, i) => {
        let pull = 0;
        if (pointer) {
          const d = Math.hypot(centres[i].x - pointer.x, centres[i].y - pointer.y) / (fontPx * REACH);
          pull = d < 1 ? (1 - d) * (1 - d) * STRENGTH : 0;
        }
        const ty = offsets[i].y * fontPx * pull;
        const tr = offsets[i].r * pull;
        now[i].y += (ty - now[i].y) * follow;
        now[i].r += (tr - now[i].r) * follow;
        if (Math.abs(ty - now[i].y) > 0.1 || Math.abs(tr - now[i].r) > 0.05) moving = true;
        span.style.transform = `translateY(${now[i].y.toFixed(2)}px) rotate(${now[i].r.toFixed(2)}deg)`;
      });
      frame = moving || pointer ? requestAnimationFrame(tick) : 0;
    };

    const start = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      const box = h1.getBoundingClientRect();
      pointer = { x: e.clientX - box.left, y: e.clientY - box.top };
      start();
    };
    const enter = (e: PointerEvent) => { measure(); move(e); };
    const release = () => { pointer = null; start(); };
    const lift = (e: PointerEvent) => { if (e.pointerType !== "mouse") release(); }; // finger lifted

    const events = { pointerenter: enter, pointerdown: enter, pointermove: move, pointerleave: release, pointerup: lift, pointercancel: release };
    for (const [name, fn] of Object.entries(events)) h1.addEventListener(name, fn as EventListener);
    window.addEventListener("resize", measure);
    return () => {
      for (const [name, fn] of Object.entries(events)) h1.removeEventListener(name, fn as EventListener);
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(frame);
      spans.forEach((s) => { s.style.transform = ""; });
    };
  }, []);

  let index = 0;
  return (
    // pan-y: a vertical swipe still scrolls the page, a sideways sweep plays with the letters
    <h1 ref={root} className={className} style={{ touchAction: "pan-y" }}>
      <span className="sr-only">{label}</span>
      {lines.map((line) => (
        <span key={line} aria-hidden className="block">
          {[...line].map((char) => {
            const i = index++;
            const n = noise(i);
            return (
              // Outer span plays the load animation, inner span takes the pointer offset,
              // so the two never fight over the same transform
              <span
                key={i}
                className="intro-letter"
                style={{ "--from-y": `${n.y}em`, "--from-r": `${n.r}deg`, "--delay": `${n.delay}ms` } as CSSProperties}
              >
                <span ref={(s) => { letters.current[i] = s; }} className="inline-block will-change-transform">
                  {char}
                </span>
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}
