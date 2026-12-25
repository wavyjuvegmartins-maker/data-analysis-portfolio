"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { skills } from "@/content/portfolio";
import { band, container, focusRing, heading, sceneBox, sceneHint } from "./ui";

const SkillsStack = dynamic(() => import("./PortfolioScenes").then((m) => m.SkillsStack));

export default function Skills() {
  // Shared by the buttons and the 3D stack, so either one drives the other
  const [active, setActive] = useState(0);

  return (
    <section id="skills" aria-labelledby="skills-heading" className={band}>
      <div className={`${container} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
        {/* 3D on top on phones, on the right on desktop */}
        <div className="lg:col-start-2 lg:row-start-1">
          <div className={sceneBox}>
            <SkillsStack active={active} onActiveChange={setActive} />
          </div>
          <p className={sceneHint}>{skills.sceneHint}</p>
        </div>

        <div className="lg:col-start-1 lg:row-start-1">
          <h2 id="skills-heading" className={heading}>
            {skills.heading}
          </h2>
          <p className="mt-6 max-w-[52ch] text-base leading-7 text-pretty text-ink/80">{skills.intro}</p>

          <div role="group" aria-label="Skill areas" className="mt-8 flex flex-col gap-3">
            {skills.groups.map((group, i) => {
              const on = i === active;
              return (
                <button
                  key={group.name}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onPointerEnter={(e) => { if (e.pointerType === "mouse") setActive(i); }}
                  className={`relative rounded-sm border py-4 pr-5 pl-6 text-left transition-colors ${focusRing} ${
                    on ? "border-ink/25 bg-paper/60" : "border-ink/10 hover:border-ink/25"
                  }`}
                >
                  {/* A bar along the left edge marks the selected layer, like the bars in the charts */}
                  <span
                    aria-hidden
                    className={`absolute inset-y-3 left-0 w-1 rounded-r-sm bg-accent transition-opacity ${on ? "opacity-100" : "opacity-0"}`}
                  />
                  <span className="block font-display text-3xl leading-none font-black text-ink">{group.name}</span>
                  <span className="mt-2 block text-sm leading-6 text-ink/75">{group.summary}</span>
                  <span className="mt-3 flex flex-wrap gap-1.5">
                    {group.tools.map((tool) => (
                      <span
                        key={tool}
                        className={`rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors ${
                          on ? "bg-blue text-ice" : "bg-blue/10 text-blue"
                        }`}
                      >
                        {tool}
                      </span>
                    ))}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
