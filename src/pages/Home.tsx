// src/pages/Home.tsx
import { AboutSection } from "../components/about-section/AboutSection";
import { ContactSection } from "../components/contact-section";
import { HeroSection } from "../components/hero-section";
import { ProjectSection } from "../components/project-section";
import { ServiceSection } from "../components/service-section";
import { SkillsSection } from "../components/skills-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <div id="about">
        <AboutSection />
      </div>
      <div id="services">
        <ServiceSection />
      </div>
      <SkillsSection />

      <div id="projects">
        <ProjectSection />
      </div>
      <div id="contact">
        <ContactSection />
      </div>
    </>
  );
}
