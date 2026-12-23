"use client";

import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { ExperienceSection } from "./ExperienceSection";
import { ProjectsSection } from "./ProjectsSection";
import { SkillsSection } from "./SkillsSection";
import { EducationSection } from "./EducationSection";
import { AchievementsSection } from "./AchievementsSection";
import { ContactSection } from "./ContactSection";
import { ResumeModal } from "./ResumeModal";
import { PROJECTS } from "@/data/projects";

export function PortfolioApp() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F4F0E8] text-[#141414]">
        <div className="grain-overlay" aria-hidden="true" />
        <Navbar onOpenResume={() => setResumeOpen(true)} />

        <main>
          <HeroSection />
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection projects={PROJECTS} />
          <SkillsSection />
          <EducationSection />
          <AchievementsSection />
        </main>

        <ContactSection />
        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      </div>
    </MotionConfig>
  );
}
