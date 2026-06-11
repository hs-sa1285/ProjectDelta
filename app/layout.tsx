import type { Metadata } from "next";
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Project Delta — A structured admissions system",
  description:
    "An 8-session program for ambitious students preparing for top universities. Academic strategy, extracurriculars, positioning, and execution.",
  openGraph: {
    title: "Project Delta",
    description:
      "A structured system for ambitious students preparing for top universities.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <body className="font-sans bg-ink text-fg min-h-screen relative">
        {/* fixed atmosphere layers */}
        <div className="fields fixed inset-0 -z-20 pointer-events-none" aria-hidden="true" />
        <div className="blueprint fixed inset-0 -z-10 pointer-events-none" aria-hidden="true" />
        <div className="grain fixed inset-0 z-50 pointer-events-none" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
