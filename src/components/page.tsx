// =============================================================
// src/app/page.tsx
// Main Homepage Assembly
// Aurora Intelligence Theme
// =============================================================

import Hero from "@/components/Hero";
import About from "@/components/About";
import Metrics from "@/components/Metrics";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Certifications from "@/components/Certifications";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Metrics />
      <Skills />
      <Projects />
      <Achievements />
      <Certifications />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
}