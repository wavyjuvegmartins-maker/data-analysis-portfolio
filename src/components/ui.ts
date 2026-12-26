// Shared class strings so every section below the hero matches it

/** Same container as the hero */
export const container = "mx-auto w-full max-w-6xl px-6";

/** Vertical rhythm for a full-width section band; scroll margin clears the fixed nav.
 *  On phones the scroll margin is the nav's own height and the top padding is small,
 *  so a section lands right under the nav and fits on one screen. */
export const band = "scroll-mt-14 pt-5 pb-10 sm:scroll-mt-16 sm:py-20 lg:py-28";

/** Section headings: the hero's display face, a step down from the name */
export const heading = "font-display text-[clamp(2.5rem,9vw,4.5rem)] leading-[0.9] font-black text-ink text-balance";

/** The line under a section heading: what the section is about, in the same face, smaller */
export const tagline = "mt-1 font-display text-xl leading-tight font-bold text-balance text-blue sm:mt-2 sm:text-3xl";

/** Two-column section grid: tight on phones so a section fits on one screen */
export const sectionGrid = "grid items-center gap-5 sm:gap-10 lg:grid-cols-2 lg:gap-16";

/** Wrapper for a 3D scene: the scenes fill their parent, so it needs an explicit height.
 *  Short on phones: the camera refits, so the model shrinks rather than being cropped. */
export const sceneBox = "relative h-[46vw] max-h-[240px] w-full sm:h-[600px] sm:max-h-none";

/** Small caption under a scene, matching the hero's "Drag to turn it" */
export const sceneHint = "pointer-events-none mt-1 text-center sm:mt-2 text-xs font-medium text-blue";

export const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink";

/** Hero button styles */
export const buttonPrimary = `inline-flex h-11 items-center rounded-sm bg-accent px-5 font-semibold text-on-accent transition-colors hover:bg-ink hover:text-ice ${focusRing}`;
export const buttonSecondary = `inline-flex h-11 items-center rounded-sm border border-ink/25 px-5 font-semibold text-ink transition-colors hover:border-ink ${focusRing}`;
export const textLink = `text-blue underline decoration-blue/30 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink ${focusRing}`;
