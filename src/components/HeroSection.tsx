"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { scrollToSection } from "./SmoothScrollProvider";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-1px)] w-full items-center bg-[#F4F0E8] pt-24 pb-16 text-[#141414] sm:pt-28 lg:pb-20"
    >
      <div className="mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        {/* Typography Column */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 flex flex-col lg:order-1 lg:col-span-7"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-[1.5px] w-8 bg-[#702D3D]" aria-hidden="true" />
            <span className="editorial-serif text-lg italic tracking-[0.02em] text-[#702D3D] sm:text-xl">
              {PROFILE.heroTitle}
            </span>
          </div>

          <h1 className="editorial-display text-[clamp(3rem,7.2vw,6.8rem)] leading-[0.94] font-medium tracking-[-0.04em] text-[#141414]">
            <span className="block">{PROFILE.firstName}</span>
            <span className="block">{PROFILE.lastName}</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-[1.72] text-[#141414]/80 sm:text-lg">
            {PROFILE.tagline}
          </p>

          <p className="editorial-display mt-3 text-[11px] font-medium tracking-[0.16em] text-[#77736F] uppercase">
            {PROFILE.professionalTitle}
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollToSection("projects")}
              className="editorial-display inline-flex cursor-pointer items-center gap-2 bg-[#141414] px-6 py-3.5 text-xs font-medium tracking-[0.15em] text-[#F4F0E8] uppercase transition-colors duration-200 hover:bg-[#702D3D]"
            >
              View My Work
              <ArrowDownRight className="h-4 w-4" />
            </button>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFilename}
              className="editorial-display inline-flex cursor-pointer items-center gap-2 border border-[#141414]/35 bg-transparent px-6 py-3.5 text-xs font-medium tracking-[0.15em] text-[#141414] uppercase transition-colors duration-200 hover:border-[#B79A70] hover:bg-[#B79A70]"
            >
              <Download className="h-3.5 w-3.5" />
              Download Resume
            </a>

            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="editorial-display inline-flex cursor-pointer items-center gap-2 border-b border-[#702D3D] px-1 py-2 text-xs font-medium tracking-[0.15em] text-[#702D3D] uppercase transition-opacity duration-150 hover:opacity-75"
            >
              <Mail className="h-3.5 w-3.5" />
              Get In Touch
            </button>
          </div>

          {/* Social Links */}
          <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-[#141414]/12 pt-5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-display inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium tracking-[0.12em] text-[#141414]/80 uppercase transition-colors duration-150 hover:text-[#702D3D]"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <span className="h-3.5 w-[1px] bg-[#141414]/20" aria-hidden="true" />
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-display inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium tracking-[0.12em] text-[#141414]/80 uppercase transition-colors duration-150 hover:text-[#702D3D]"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <span className="h-3.5 w-[1px] bg-[#141414]/20" aria-hidden="true" />
            <span className="text-xs text-[#77736F]">{PROFILE.location}</span>
          </div>
        </motion.div>

        {/* Clean, Naturally Cropped Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
        >
          <div className="w-full max-w-[300px] sm:max-w-[350px] lg:max-w-[380px]">
            {/* Clean single aligned frame with snug champagne-gold border and zero awkward gaps */}
            <div className="overflow-hidden border border-[#B79A70] bg-[#EAE6DF] p-2 shadow-sm">
              <div className="aspect-[6/7] w-full overflow-hidden bg-[#F1EFEA]">
                <img
                  src={PROFILE.profileImage}
                  alt="Portrait of Bhoomika Hegde"
                  className="h-full w-full object-cover object-[50%_72%]"
                  loading="eager"
                />
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] font-medium tracking-[0.12em] text-[#77736F] uppercase">
              <span>DSCE &apos;27 — AI &amp; ML</span>
              <span className="text-[#702D3D]">CGPA 9.03</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
