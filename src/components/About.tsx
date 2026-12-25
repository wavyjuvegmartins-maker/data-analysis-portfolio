"use client";

import dynamic from "next/dynamic";
import { about } from "@/content/portfolio";
import { band, container, heading, sceneBox, sceneHint } from "./ui";

// ssr stays on: the server renders the scene's poster image, the 3D takes over in the browser
const AboutLens = dynamic(() => import("./PortfolioScenes").then((m) => m.AboutLens));

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className={`${band} bg-paper/40`}>
      <div className={`${container} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
        {/* 3D first: on top on phones, on the left on desktop (the hero has it on the right) */}
        <div>
          <div className={sceneBox}>
            <AboutLens />
          </div>
          <p className={sceneHint}>{about.sceneHint}</p>
        </div>

        <div>
          <h2 id="about-heading" className={heading}>
            {about.heading}
          </h2>
          <div className="mt-6 flex max-w-[60ch] flex-col gap-4 text-base leading-7 text-pretty text-ink/80">
            {about.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <dl className="mt-8 grid gap-x-8 gap-y-4 border-t border-ink/15 pt-6 text-sm sm:grid-cols-[auto_1fr]">
            {about.facts.map(({ term, detail }) => (
              <div key={term} className="contents">
                <dt className="font-semibold text-ink">{term}</dt>
                <dd className="-mt-3 text-ink/75 sm:mt-0">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
