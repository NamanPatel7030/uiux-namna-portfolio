"use client";

import { useState } from "react";
import { Loader } from "@/components/loader/Loader";
import { SmoothScroll } from "@/components/smooth-scroll/SmoothScroll";
import { Nav } from "@/components/chrome/Nav";
import { SyncCssVars } from "@/components/chrome/SyncCssVars";
import { Hero } from "@/components/scenes/Hero";
import { Process } from "@/components/scenes/Process";
import { Works } from "@/components/scenes/Works";
import { Story } from "@/components/scenes/Story";
import { Playground } from "@/components/scenes/Playground";
import { Stats } from "@/components/scenes/Stats";
import { Recognition } from "@/components/scenes/Recognition";
import { Contact } from "@/components/scenes/Contact";

/**
 * Main entry. The portfolio is composed of scenes  -  each is a self-
 * contained "moment" of the experience.
 *
 * Order: Hero → Process → Works → Story → Playground → Stats →
 *        Recognition → Contact
 */
export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <main className="relative">
      <SmoothScroll />
      <SyncCssVars />
      <Nav />
      <Loader onDone={() => setLoaded(true)} />

      {/* All scenes */}
      <Hero />
      <Process />
      <Works />
      <Story />
      <Playground />
      <Stats />
      <Recognition />
      <Contact />
    </main>
  );
}