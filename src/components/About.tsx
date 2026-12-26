"use client";

import dynamic from "next/dynamic";
import { about } from "@/content/portfolio";
import { band, sectionGrid, tagline, container, heading, sceneBox, sceneHint } from "./ui";

// ssr stays on: the server renders the scene's poster image, the 3D takes over in the browser
const AboutLens = dynamic(() => import("./PortfolioScenes").then((m) => m.AboutLens));

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className={`${band} bg-band-mist`}>
      <div className={`${container} ${sectionGrid}`}>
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
          <p className={tagline}>{about.tagline}</p>
          <div className="mt-3 flex max-w-[60ch] flex-col gap-3 sm:mt-6 sm:gap-4 text-base leading-7 text-pretty text-ink/80">
            {about.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 border-t border-ink/15 pt-4 text-sm sm:mt-8 sm:gap-x-8 sm:gap-y-4 sm:pt-6">
            {about.facts.map(({ term, detail }) => (
              <div key={term} className="contents">
                <dt className="font-semibold text-ink">{term}</dt>
                <dd className="text-ink/75">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
