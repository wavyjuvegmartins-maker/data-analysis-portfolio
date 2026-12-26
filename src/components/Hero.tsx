"use client";

import { useCallback, useState, type CSSProperties } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { contactLinks } from "@/content/portfolio";
import HeroName from "./HeroName";

// Still of the same scene, shown while the 3D code and the model file load
function Poster({ hidden = false }: { hidden?: boolean }) {
  return (
    <Image
      src="/noise-to-signal-poster.webp"
      alt="Data cubes arranged into a rising 3D bar chart with a trend line and donut chart"
      fill
      priority
      sizes="(min-width: 1024px) 50vw, 100vw"
      className={`object-contain transition-opacity duration-500 ${hidden ? "opacity-0" : "opacity-100"}`}
    />
  );
}

// The poster stays underneath until the model itself has loaded, not just the code,
// so the box is never empty in between
const NoiseToSignal = dynamic(() => import("./NoiseToSignal"), {
  ssr: false,
  loading: () => null,
});

// Esther's toolkit: these float around the 3D model when a visitor hovers, touches or drags it
const TECH = ["SQL", "MySQL", "Excel", "Power Query", "Power BI", "DAX"];

// Links come from contactLinks in src/content/portfolio.ts, shared with Contact and the footer,
// so each address is set in one place. The hero keeps its own order: LinkedIn, WhatsApp, Email.
const hrefFor = (label: string) => {
  const link = contactLinks.find((l) => l.label === label);
  if (!link) throw new Error(`No "${label}" entry in contactLinks`);
  return link.href;
};
const LINKS = ["LinkedIn", "WhatsApp", "Email"].map((label) => ({ label, href: hrefFor(label) }));

const NAME = ["ESTHER", "NNAKIRE"];

// The intro lines follow the name in sequence
const step = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink";

export default function Hero() {
  const [modelReady, setModelReady] = useState(false);
  const handleModelReady = useCallback(() => setModelReady(true), []);

  return (
    // Phones: exactly one screen. Name, role and buttons on top, the 3D model fills what's left.
    // From sm up: the original grid, unchanged.
    <section className="mx-auto flex h-svh min-h-[520px] w-full max-w-6xl flex-col gap-4 px-6 pt-16 pb-4 sm:grid sm:h-auto sm:min-h-0 sm:items-center sm:gap-12 sm:pb-12 lg:min-h-svh lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:py-20">
      <div>
        <HeroName
          lines={NAME}
          label="Esther Nnakire"
          className="w-fit font-display text-[clamp(3.5rem,19vw,7rem)] leading-[0.88] font-black text-ink select-none"
        />

        <p
          className="intro-step mt-5 max-w-[32ch] text-xl sm:mt-7 leading-snug font-medium text-ink sm:text-2xl"
          style={step(950)}
        >
          Data analyst based in Nigeria. I take messy, scattered data and turn it into clear answers a
          team can act on.
        </p>

        {/* The detail lines and text links are left out on phones, so the hero fits one screen */}
        <p className="intro-step mt-4 hidden max-w-[56ch] text-base sm:block leading-7 text-pretty text-ink/75" style={step(1100)}>
          I query and model data in SQL, check it in Excel, and build Power BI dashboards that explain
          themselves. When a number lands in front of someone making a decision, I make sure it holds
          up.
        </p>

        {/* CONFIRM: keep this line only while it's true */}
        <p className="intro-step mt-6 hidden items-center gap-2.5 sm:flex text-sm font-medium text-blue" style={step(1250)}>
          <span aria-hidden className="size-2 rounded-full bg-accent" />
          Open to data analyst roles, remote or on-site
        </p>

        <div className="intro-step mt-6 flex flex-wrap items-center gap-3 sm:mt-8" style={step(1350)}>
          <a
            href="#projects"
            className={`inline-flex h-11 items-center rounded-sm bg-accent px-5 font-semibold text-on-accent transition-colors hover:bg-ink hover:text-ice ${focusRing}`}
          >
            See my work
          </a>
          <a
            href="#contact"
            className={`inline-flex h-11 items-center rounded-sm border border-ink/25 px-5 font-semibold text-ink transition-colors hover:border-ink ${focusRing}`}
          >
            Get in touch
          </a>
        </div>

        <ul className="intro-step mt-6 hidden gap-6 text-sm font-medium sm:flex" style={step(1450)}>
          {LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={`text-blue underline decoration-blue/30 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink ${focusRing}`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* NoiseToSignal fills its parent, so the parent needs an explicit height */}
      <div className="group relative min-h-[180px] w-full flex-1 cursor-grab sm:h-[420px] sm:flex-none active:cursor-grabbing sm:h-[420px] lg:h-[500px]">
        <Poster hidden={modelReady} />
        <NoiseToSignal labels={TECH} onReady={handleModelReady} />
        <p className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-medium text-blue transition-opacity duration-500 group-hover:opacity-0">
          Drag to turn it
        </p>
      </div>
    </section>
  );
}
