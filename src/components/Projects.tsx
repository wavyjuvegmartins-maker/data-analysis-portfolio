"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { projects } from "@/content/portfolio";
import { band, sectionGrid, tagline, container, focusRing, heading, sceneBox, sceneHint, textLink } from "./ui";

const ProjectsDashboard = dynamic(() => import("./PortfolioScenes").then((m) => m.ProjectsDashboard));

// The 3D panels, in the model's order
const PANELS = ["Bar chart", "Trend line", "Donut chart", "Heatmap"];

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
  // Each project names the 3D panel it belongs to; a panel without a project does nothing
  const panelOf = (i: number) => PANELS.indexOf(projects.items[i].panel);
  const pickPanel = (panel: number) => {
    const i = projects.items.findIndex((item) => item.panel === PANELS[panel]);
    if (i >= 0) setActive(i);
  };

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
    <section id="projects" aria-labelledby="projects-heading" className={`${band} bg-paper`}>
      <div className={`${container} ${sectionGrid}`}>
        {/* 3D first: on top on phones, on the left on desktop */}
        <div>
          <div className={sceneBox}>
            <ProjectsDashboard active={panelOf(active)} onActiveChange={pickPanel} />
          </div>
          <p className={sceneHint}>{projects.sceneHint}</p>
        </div>

        <div>
          <h2 id="projects-heading" className={heading}>
            {projects.heading}
          </h2>
          <p className={tagline}>{projects.tagline}</p>
          <p className="mt-6 hidden max-w-[52ch] text-base leading-7 text-pretty text-ink/80 sm:block">{projects.intro}</p>

          <div role="tablist" aria-label="Projects" onKeyDown={onKeyDown} className="mt-3 grid grid-cols-3 gap-2 sm:mt-8 sm:gap-3">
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
                  className={`relative rounded-sm border py-2.5 pr-1.5 pl-3 text-left sm:py-3 sm:pr-3 sm:pl-5 transition-colors ${focusRing} ${
                    on ? "border-ink/25 bg-paper/80" : "border-ink/10 hover:border-ink/25"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute inset-y-2.5 left-0 w-1 rounded-r-sm bg-accent transition-opacity ${on ? "opacity-100" : "opacity-0"}`}
                  />
                  <span className="block text-[13px] leading-5 font-semibold text-ink sm:text-sm">{item.tab}</span>
                  {/* Which 3D panel this project is linked to */}
                  <span className="mt-1 hidden text-xs text-blue sm:block">{item.panel}</span>
                </button>
              );
            })}
          </div>

          <div
            id="project-panel"
            role="tabpanel"
            aria-labelledby={`project-tab-${active}`}
            className="mt-3 border-t border-ink/15 pt-3 sm:mt-6 sm:pt-6"
          >
            {/* On phones the selected tab already shows the title */}
            <h3 className="hidden font-display text-3xl leading-none font-black text-balance text-ink sm:block">{project.title}</h3>
            {/* Run-in labels on phones ("Problem: ..."), a label column from sm up */}
            <dl className="flex flex-col gap-2 text-sm leading-6 sm:mt-5 sm:grid sm:grid-cols-[auto_1fr] sm:gap-x-6 sm:gap-y-4">
              {ROWS.map(({ key, label }) => (
                <div key={key} className="sm:contents">
                  <dt className="inline font-semibold text-ink after:content-[':_'] sm:block sm:after:content-none">{label}</dt>
                  <dd className="inline text-pretty text-ink/75 sm:block">{project[key]}</dd>
                </div>
              ))}
            </dl>
            {/* Hidden on phones to save room: the approach already names the tools */}
            <ul aria-label="Tools" className="mt-5 hidden sm:flex flex-wrap gap-1.5">
              {project.tools.map((tool) => (
                <li key={tool} className="rounded-full bg-blue px-2.5 py-0.5 text-xs font-medium text-ice">
                  {tool}
                </li>
              ))}
            </ul>
            {/* Screenshots of the real dashboards; each opens full size in a new tab */}
            <ul
              aria-label="Dashboard screenshots"
              className="mt-4 grid grid-cols-3 gap-3 sm:mt-6"
            >
              {project.dashboards.map((d) => (
                <li key={d.label} className={project.dashboards.length > 1 ? "" : "col-span-2"}>
                  <a
                    href={d.image.src}
                    target="_blank"
                    rel="noopener"
                    className={`group block rounded-sm ${focusRing}`}
                  >
                    <Image
                      src={d.image}
                      alt={d.alt}
                      placeholder="blur"
                      sizes={project.dashboards.length > 1 ? "(min-width: 1152px) 170px, (min-width: 1024px) 15vw, 30vw" : "(min-width: 1152px) 350px, (min-width: 1024px) 30vw, 60vw"}
                      className={`h-auto w-full rounded-sm border border-ink/15 bg-white transition-[border-color] group-hover:border-ink/40 ${
                        project.dashboards.length > 1 ? "aspect-[5/4] object-cover object-top" : ""
                      }`}
                    />
                    {/* Names are visible from sm up; on phones they stay readable by screen readers */}
                    <span className="sr-only mt-1.5 text-xs leading-4 font-medium text-ink underline-offset-2 group-hover:underline sm:not-sr-only sm:block">
                      {d.label}
                      <span className="sr-only"> (opens full size in a new tab)</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            {/* The project's own files: the slides that explain it, and the workbook where there is one */}
            <ul aria-label="Project files" className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm sm:mt-5">
              {project.files.map((file) => (
                <li key={file.href}>
                  <a href={file.href} download className={`inline-flex items-center gap-1.5 font-semibold ${textLink}`}>
                    <svg aria-hidden viewBox="0 0 16 16" className="size-3.5 fill-none stroke-current stroke-2">
                      <path d="M8 2v8M4.5 6.5 8 10l3.5-3.5M3 13.5h10" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {file.label}
                    <span className="hidden font-normal text-ink/60 sm:inline">({file.format})</span>
                    <span className="sr-only sm:hidden">, {file.format}</span>
                    <span className="sr-only">, {project.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
