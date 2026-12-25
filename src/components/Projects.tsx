"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import dynamic from "next/dynamic";
import { projects } from "@/content/portfolio";
import { band, buttonSecondary, container, focusRing, heading, sceneBox, sceneHint } from "./ui";

const ProjectsDashboard = dynamic(() => import("./PortfolioScenes").then((m) => m.ProjectsDashboard));

const ROWS = [
  { key: "problem", label: "Problem" },
  { key: "approach", label: "Approach" },
  { key: "result", label: "Result" },
] as const;

export default function Projects() {
  // Shared by the project tabs and the 3D panels, so either one drives the other
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const project = projects.items[active];
  const count = projects.items.length;

  // Arrow keys move between projects (and select them), as in any tab list
  const onKeyDown = (e: KeyboardEvent) => {
    const from = Math.max(0, tabs.current.indexOf(e.target as HTMLButtonElement));
    const next = { ArrowRight: from + 1, ArrowDown: from + 1, ArrowLeft: from - 1, ArrowUp: from - 1, Home: 0, End: count - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const i = (next + count) % count;
    setActive(i);
    tabs.current[i]?.focus();
  };

  return (
    <section id="projects" aria-labelledby="projects-heading" className={`${band} bg-paper/40`}>
      <div className={`${container} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
        {/* 3D first: on top on phones, on the left on desktop */}
        <div>
          <div className={sceneBox}>
            <ProjectsDashboard active={active} onActiveChange={setActive} />
          </div>
          <p className={sceneHint}>{projects.sceneHint}</p>
        </div>

        <div>
          <h2 id="projects-heading" className={heading}>
            {projects.heading}
          </h2>
          <p className="mt-6 max-w-[52ch] text-base leading-7 text-pretty text-ink/80">{projects.intro}</p>

          <div role="tablist" aria-label="Projects" onKeyDown={onKeyDown} className="mt-8 grid grid-cols-2 gap-3">
            {projects.items.map((item, i) => {
              const on = i === active;
              return (
                <button
                  key={i}
                  ref={(b) => { tabs.current[i] = b; }}
                  id={`project-tab-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  aria-controls="project-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`relative rounded-sm border py-3 pr-3 pl-5 text-left transition-colors ${focusRing} ${
                    on ? "border-ink/25 bg-paper/80" : "border-ink/10 hover:border-ink/25"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute inset-y-2.5 left-0 w-1 rounded-r-sm bg-accent transition-opacity ${on ? "opacity-100" : "opacity-0"}`}
                  />
                  <span className="block text-sm leading-5 font-semibold text-ink">{item.title}</span>
                  {/* Which 3D panel this project is linked to */}
                  <span className="mt-1 block text-xs text-blue">{item.panel}</span>
                </button>
              );
            })}
          </div>

          <div
            id="project-panel"
            role="tabpanel"
            aria-labelledby={`project-tab-${active}`}
            className="mt-6 border-t border-ink/15 pt-6"
          >
            <h3 className="font-display text-3xl leading-none font-black text-balance text-ink">{project.title}</h3>
            <dl className="mt-5 grid gap-x-6 gap-y-4 text-sm leading-6 sm:grid-cols-[auto_1fr]">
              {ROWS.map(({ key, label }) => (
                <div key={key} className="contents">
                  <dt className="font-semibold text-ink">{label}</dt>
                  <dd className="-mt-3 text-pretty text-ink/75 sm:mt-0">{project[key]}</dd>
                </div>
              ))}
            </dl>
            <ul aria-label="Tools" className="mt-5 flex flex-wrap gap-1.5">
              {project.tools.map((tool) => (
                <li key={tool} className="rounded-full bg-blue px-2.5 py-0.5 text-xs font-medium text-ice">
                  {tool}
                </li>
              ))}
            </ul>
            <a href={project.link.href} className={`mt-6 ${buttonSecondary}`}>
              {project.link.label}
              <span className="sr-only">: {project.title}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
