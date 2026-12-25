// Esther's "EN" monogram: the E is drawn as three bars, like a small bar chart, and the
// dot on the N is the accent. Main strokes use currentColor, so the mark follows the theme
// (set text-blue on light backgrounds, a light colour on dark ones).
// Source: src/esther-nnakire-logo/public/logo/mark.svg
export default function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 145 96" className={className}>
      <rect x="4" y="8" width="52" height="18" rx="5" fill="currentColor" />
      <rect x="4" y="39" width="36" height="18" rx="5" fill="#3fa6c6" />
      <rect x="4" y="70" width="52" height="18" rx="5" fill="currentColor" />
      <path
        d="M80 79V17L128 79V26"
        fill="none"
        stroke="currentColor"
        strokeWidth="18"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="128" cy="17" r="13" className="fill-accent" />
    </svg>
  );
}
