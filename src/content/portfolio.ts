// All copy for the sections below the hero lives here.
// Anything in [square brackets] is a placeholder: replace it with real details or delete it.
// Don't add projects, employers, numbers or testimonials that aren't real.

export const about = {
  heading: "The pattern under the noise",
  paragraphs: [
    "I'm a data analyst based in Nigeria. Most of my work starts with a question nobody can answer yet and a pile of data that isn't ready to answer it.",
    "[PLACEHOLDER: your background in one or two sentences, e.g. what you studied, how you got into data, or the kind of teams you've worked with.]",
    "[PLACEHOLDER: what you're looking for next, or what you care about in your work.]",
  ],
  facts: [
    { term: "Based in", detail: "Nigeria" },
    { term: "Works with", detail: "SQL, Python, Excel, Power BI, Tableau" },
    { term: "Education", detail: "[PLACEHOLDER: degree, school or certification]" },
  ],
  sceneHint: "Move across the grid to find the trend",
};

// Order matches the 3D stack from the bottom up: 0 data, 1 analysis, 2 storytelling.
// Edit the tool lists so they only name what you actually use.
export const skills = {
  heading: "Three layers of the job",
  intro:
    "Every analysis moves up the same stack: get the data right, find what it says, then make it easy to act on.",
  groups: [
    {
      name: "Data",
      summary: "Pull, join and clean data so the numbers can be trusted.",
      tools: ["SQL", "Excel", "Power Query", "pandas"],
    },
    {
      name: "Analysis",
      summary: "Explore and test the data to find what's really driving the numbers.",
      tools: ["Python", "pandas", "NumPy", "Excel pivot tables"],
    },
    {
      name: "Storytelling",
      summary: "Turn findings into dashboards and short write-ups people can act on.",
      tools: ["Power BI", "Tableau"],
    },
  ],
  sceneHint: "Hover or tap a layer",
};

// Four slots, matched in order to the 3D panels: 0 bar chart, 1 trend line, 2 donut, 3 heatmap.
// Every field is a placeholder. Use real projects only, and real results only: if there's no
// measurable outcome, describe what the work made possible instead of inventing a number.
const projectPlaceholder = (n: number, panel: string) => ({
  panel,
  title: `[PLACEHOLDER: Project ${n} title]`,
  problem: "[PLACEHOLDER: the question or problem, and who needed the answer]",
  approach: "[PLACEHOLDER: the data you used and what you did with it]",
  result: "[PLACEHOLDER: what the work showed or changed]",
  tools: ["[PLACEHOLDER: tools used]"],
  link: { label: "View project", href: "#" }, // PLACEHOLDER: GitHub repo, dashboard or write-up
});

export const projects = {
  heading: "Selected work",
  intro: "Pick a project to see the question, how I answered it and what came of it.",
  items: [
    projectPlaceholder(1, "Bar chart"),
    projectPlaceholder(2, "Trend line"),
    projectPlaceholder(3, "Donut chart"),
    projectPlaceholder(4, "Heatmap"),
  ],
  sceneHint: "Hover or tap a panel",
};

// A real sequence, so it's shown numbered. Edit each step to describe how you actually work.
export const processFlow = {
  heading: "From question to answer",
  intro: "Messy data goes in at the top. What comes out the other end is something a team can use.",
  steps: [
    {
      name: "Collect",
      detail: "Start from the question, then find the data that can answer it, wherever it lives: databases, spreadsheets or exports.",
    },
    {
      name: "Clean",
      detail: "Fix types, duplicates, gaps and mismatched keys, and note every change so the work can be checked.",
    },
    {
      name: "Analyse",
      detail: "Explore, segment and test until the pattern is clear, then sense-check it against what the team already knows.",
    },
    {
      name: "Present",
      detail: "Build the dashboard or write-up around the decision it supports, with any caveats stated plainly.",
    },
  ],
  sceneHint: "Hover to speed it up, tap for a surge",
};

// Used by the Contact section and the footer. Replace every href and value with the real ones.
export const contactLinks = [
  { label: "Email", value: "[PLACEHOLDER: you@example.com]", href: "#" }, // e.g. "mailto:you@example.com"
  { label: "LinkedIn", value: "[PLACEHOLDER: linkedin.com/in/your-profile]", href: "#" },
  { label: "GitHub", value: "[PLACEHOLDER: github.com/your-username]", href: "#" },
  { label: "CV", value: "Download as PDF", href: "#" }, // e.g. "/esther-nnakire-cv.pdf" in /public
];

export const contact = {
  heading: "Hiring a data analyst?",
  intro:
    "I'm happy to talk about a role, a project or a dataset that needs a second look. Email is the best way to reach me.",
  sceneHint: "Hover a link or tap the envelope",
};
