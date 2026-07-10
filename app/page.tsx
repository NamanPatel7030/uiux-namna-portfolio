import { Cursor } from "@/components/ui/Cursor";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { AIApproach } from "@/components/sections/AIApproach";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTA } from "@/components/sections/CTA";

/**
 * Editorial single-page portfolio. Each section is its own file
 * under components/sections; data lives in lib/data.ts so the JSX
 * stays declarative.
 */
export default function Home() {
  return (
    <>
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Process />
        <SelectedWork />
        <AIApproach />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}