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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
