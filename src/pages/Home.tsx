// src/pages/Home.tsx
import { AboutSection } from "../components/about-section/AboutSection";
import { ContactSection } from "../components/ContactSection";
import { HeroSection } from "../components/hero-section";
import { ProjectSection } from "../components/ProjectSection";
import Services from "../components/Service";
import Skills from "../components/Skills";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <div id="about">
        <AboutSection />
      </div>
      <div id="services">
        <Services />
      </div>
      <Skills />

      <div id="projects">
        <ProjectSection />
      </div>
      <div id="contact">
        <ContactSection />
      </div>
    </>
  );
}
