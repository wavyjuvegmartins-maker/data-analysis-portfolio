import type { Metadata } from "next";
import { Big_Shoulders, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

// Tall, condensed display face for the name: its upright letters echo the bars in the 3D chart
const display = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  axes: ["opsz"],
  // Next has no metrics to size-match a fallback for this family, so name a condensed one
  adjustFontFallback: false,
  fallback: ["Arial Narrow", "sans-serif"],
});

// Sturdy grotesque for everything else
const body = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Esther Nnakire | Data Analyst",
  description:
    "Esther Nnakire is a data analyst based in Nigeria who turns messy data into clear answers teams can act on.",
};

// Runs before the first paint: the saved choice wins, otherwise follow the system setting.
// Keep in step with ThemeToggle, which writes the same "theme" key.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the script may change data-theme before React hydrates
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
