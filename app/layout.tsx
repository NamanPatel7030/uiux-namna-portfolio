import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://namangundaniya.com"),
  title: {
    default: "Naman Gundaniya  -  AI-First UI/UX Designer",
    template: "%s · Naman Gundaniya",
  },
  description:
    "An interactive operating system showcasing the work of Naman Gundaniya  -  UI/UX designer specializing in AI-augmented product design, UX research, and scalable design systems.",
  keywords: [
    "Naman Gundaniya",
    "UI UX Designer",
    "AI Designer",
    "Product Design",
    "Design Systems",
    "UX Audit",
    "Portfolio",
  ],
  authors: [{ name: "Naman Gundaniya" }],
  openGraph: {
    title: "Naman Gundaniya  -  AI-First UI/UX Designer",
    description:
      "An interactive design OS. Scroll inside  -  there is a lot more than a resume.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Naman Gundaniya  -  AI-First UI/UX Designer",
    description:
      "An interactive design OS. Scroll inside  -  there is a lot more than a resume.",
  },
  icons: {
    icon: [
      {
        url:
          "data:image/svg+xml," +
          encodeURIComponent(
            `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%23b16cff'/><stop offset='50%' stop-color='%23ff5fa2'/><stop offset='100%' stop-color='%23ffd166'/></linearGradient></defs><rect width='32' height='32' rx='8' fill='%23050308'/><path d='M9 22V10h3l8 8V10h3v12h-3l-8-8v8z' fill='url(%23g)'/></svg>`
          ),
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrument.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
    >
      <head>
        {/*
          Theme overrides injected statically so Tailwind 4's content
          scanner cannot prune them  -  these classes are added at runtime
          via document.documentElement.classList.
        */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
.theme-light { --ink: #f6f3ff; --ink-2: #ece6ff; --paper: #0c0820; --paper-2: #20163b; --surface-1: rgba(12,8,32,0.04); --surface-2: rgba(12,8,32,0.08); --surface-stroke: rgba(12,8,32,0.12); --surface-stroke-strong: rgba(12,8,32,0.18); }
.theme-light .text-white\\/10{color:rgb(12 8 32 / .1)}.theme-light .text-white\\/15{color:rgb(12 8 32 / .15)}.theme-light .text-white\\/20{color:rgb(12 8 32 / .2)}.theme-light .text-white\\/25{color:rgb(12 8 32 / .25)}.theme-light .text-white\\/30{color:rgb(12 8 32 / .3)}.theme-light .text-white\\/35{color:rgb(12 8 32 / .35)}.theme-light .text-white\\/40{color:rgb(12 8 32 / .4)}.theme-light .text-white\\/45{color:rgb(12 8 32 / .45)}.theme-light .text-white\\/50{color:rgb(12 8 32 / .5)}.theme-light .text-white\\/55{color:rgb(12 8 32 / .55)}.theme-light .text-white\\/60{color:rgb(12 8 32 / .6)}.theme-light .text-white\\/65{color:rgb(12 8 32 / .65)}.theme-light .text-white\\/70{color:rgb(12 8 32 / .7)}.theme-light .text-white\\/75{color:rgb(12 8 32 / .75)}.theme-light .text-white\\/80{color:rgb(12 8 32 / .8)}.theme-light .text-white\\/85{color:rgb(12 8 32 / .85)}.theme-light .text-white\\/90{color:rgb(12 8 32 / .9)}.theme-light .text-white\\/95{color:rgb(12 8 32 / .95)}.theme-light .text-white{color:rgb(12 8 32)}
.theme-light .bg-black\\/20{background-color:rgb(12 8 32 / .04)}.theme-light .bg-black\\/30{background-color:rgb(12 8 32 / .06)}.theme-light .bg-black\\/40{background-color:rgb(12 8 32 / .08)}.theme-light .bg-black\\/50{background-color:rgb(12 8 32 / .10)}.theme-light .bg-black\\/60{background-color:rgb(12 8 32 / .14)}.theme-light .bg-black\\/70{background-color:rgb(12 8 32 / .18)}
.theme-light .bg-white\\/4{background-color:rgb(12 8 32 / .04)}.theme-light .bg-white\\/5{background-color:rgb(12 8 32 / .05)}.theme-light .bg-white\\/8{background-color:rgb(12 8 32 / .08)}.theme-light .bg-white\\/10{background-color:rgb(12 8 32 / .10)}.theme-light .bg-white\\/12{background-color:rgb(12 8 32 / .12)}.theme-light .bg-white\\/15{background-color:rgb(12 8 32 / .15)}.theme-light .bg-white\\/20{background-color:rgb(12 8 32 / .18)}.theme-light .bg-white\\/\\[0\\.03\\]{background-color:rgb(12 8 32 / .03)}.theme-light .bg-white\\/\\[0\\.04\\]{background-color:rgb(12 8 32 / .04)}
.theme-light .border-white\\/5{border-color:rgb(12 8 32 / .05)}.theme-light .border-white\\/8{border-color:rgb(12 8 32 / .08)}.theme-light .border-white\\/10{border-color:rgb(12 8 32 / .10)}.theme-light .border-white\\/12{border-color:rgb(12 8 32 / .12)}.theme-light .border-white\\/15{border-color:rgb(12 8 32 / .15)}.theme-light .border-white\\/20{border-color:rgb(12 8 32 / .20)}.theme-light .border-white\\/25{border-color:rgb(12 8 32 / .25)}.theme-light .border-white\\/30{border-color:rgb(12 8 32 / .30)}.theme-light .border-white\\/35{border-color:rgb(12 8 32 / .35)}.theme-light .border-white\\/45{border-color:rgb(12 8 32 / .45)}.theme-light .border-white\\/55{border-color:rgb(12 8 32 / .55)}
.theme-light .hover\\:bg-white\\/8:hover{background-color:rgb(12 8 32 / .08)}.theme-light .hover\\:bg-white\\/10:hover{background-color:rgb(12 8 32 / .10)}.theme-light .hover\\:text-white\\/85:hover{color:rgb(12 8 32 / .85)}.theme-light .hover\\:border-white\\/30:hover{border-color:rgb(12 8 32 / .30)}.theme-light .hover\\:border-white\\/45:hover{border-color:rgb(12 8 32 / .45)}
.theme-light body::before{ mix-blend-mode: multiply; opacity: calc(var(--grain-opacity, 0.07) * .5); }
.theme-light .cursor-ring{ border-color: rgba(12, 8, 32, .55); }
.theme-light .cursor-dot{ mix-blend-mode: multiply; }
`,
          }}
        />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
