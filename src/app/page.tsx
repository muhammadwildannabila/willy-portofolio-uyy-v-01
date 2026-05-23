// =============================================================
// UPDATE src/app/page.tsx
// Add Navbar to Main Homepage Assembly
// =============================================================

import Navbar from "@/components/Navbar";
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
      {/* Fixed Navigation */}
      <Navbar />

      {/* Main Sections */}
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