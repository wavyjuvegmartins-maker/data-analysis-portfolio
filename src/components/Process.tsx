"use client";

import dynamic from "next/dynamic";
import { processFlow } from "@/content/portfolio";
import { band, sectionGrid, tagline, container, heading, sceneBox, sceneHint } from "./ui";

const ProcessFunnel = dynamic(() => import("./PortfolioScenes").then((m) => m.ProcessFunnel));

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-heading" data-theme="dark" className={`${band} bg-deep`}>
      <div className={`${container} ${sectionGrid}`}>
        {/* 3D on top on phones, on the right on desktop */}
        <div className="lg:col-start-2 lg:row-start-1">
          <div className={sceneBox}>
            <ProcessFunnel />
          </div>
          <p className={sceneHint}>{processFlow.sceneHint}</p>
        </div>

        <div className="lg:col-start-1 lg:row-start-1">
          <h2 id="process-heading" className={heading}>
            {processFlow.heading}
          </h2>
          <p className={tagline}>{processFlow.tagline}</p>
          <p className="mt-3 max-w-[52ch] text-base leading-7 sm:mt-6 text-pretty text-ink/80">{processFlow.intro}</p>

          <ol className="mt-4 border-b sm:mt-8 border-ink/15">
            {processFlow.steps.map((step, i) => (
              <li key={step.name} className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-t border-ink/15 py-3 sm:py-5">
                <span aria-hidden className="font-display text-3xl leading-none sm:text-4xl font-black text-blue">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-2xl leading-none font-black text-ink sm:text-3xl">{step.name}</h3>
                  <p className="mt-1 max-w-[52ch] text-sm leading-6 sm:mt-2 text-pretty text-ink/75">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
