import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Fraunces, Inter, Caveat } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Naman Gundaniya / UI/UX Designer & Design Systems Specialist",
  description:
    "Naman Gundaniya is a UI/UX designer crafting human-centred digital products through research, AI-augmented workflows, and rigorous design systems.",
  authors: [{ name: "Naman Gundaniya" }],
  keywords: [
    "Naman Gundaniya",
    "UI UX Designer",
    "Design Systems",
    "Product Design",
    "AI Workflow",
    "Portfolio",
  ],
  openGraph: {
    title: "Naman Gundaniya / UI/UX Designer & Design Systems Specialist",
    description:
      "A research-led UI/UX designer blending human insight with an AI-augmented workflow.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} ${caveat.variable}`}
    >
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}