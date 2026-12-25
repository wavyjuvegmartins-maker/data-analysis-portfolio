import { cacheLife } from "next/cache";
import { contactLinks } from "@/content/portfolio";
import LogoMark from "./LogoMark";
import { container } from "./ui";

// The ink band is dark, so links here use a light focus outline instead of the ink one
const focusLight = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-on-deep";
const link = `text-on-deep/80 underline decoration-on-deep/30 underline-offset-4 transition-colors hover:text-on-deep hover:decoration-on-deep ${focusLight}`;

// Cache Components won't prerender a bare new Date(); the year is cached as a stable value instead
async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function Footer() {
  return (
    <footer className="bg-deep text-on-deep">
      <div className={`${container} flex flex-col gap-8 py-12 sm:flex-row sm:items-end sm:justify-between`}>
        <div>
          <p className="flex items-center gap-3 font-display text-4xl leading-none font-black">
            <LogoMark className="h-8 w-auto shrink-0" />
            Esther Nnakire
          </p>
          <p className="mt-2 text-sm text-on-deep/70">Data analyst based in Nigeria</p>
        </div>

        <ul aria-label="Contact" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {contactLinks.map(({ label, href }) => (
            <li key={label}>
              <a href={href} className={link}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className={container}>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-on-deep/15 py-6 text-xs text-on-deep/60">
          <p>© {await getCurrentYear()} Esther Nnakire</p>
          <a href="#top" className={link}>
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
