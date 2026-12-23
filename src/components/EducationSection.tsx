"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { EDUCATION } from "@/data/education";

export function EducationSection() {
  return (
    <section
      id="education"
      className="bg-[#141414] py-20 text-[#F4F0E8] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#F4F0E8]/14 pb-5">
          <h2 className="editorial-display text-3xl font-medium tracking-[-0.025em] text-[#F4F0E8] sm:text-4xl lg:text-5xl">
            Education
          </h2>
          <span className="inline-flex items-center gap-2 text-xs tracking-[0.14em] text-[#A39E98] uppercase">
            <GraduationCap className="h-4 w-4 text-[#B79A70]" />
            2019 — 2027
          </span>
        </div>

        <div className="divide-y divide-[#F4F0E8]/14 border-b border-[#F4F0E8]/14">
          {EDUCATION.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className="grid grid-cols-1 items-center gap-4 py-8 transition-colors duration-200 hover:bg-[#F4F0E8]/[0.02] md:grid-cols-12 md:gap-8 md:px-3 md:py-10"
            >
              <div className="md:col-span-3">
                <span className="editorial-display block text-sm font-medium tracking-[0.12em] text-[#B79A70] uppercase">
                  {edu.period}
                </span>
                <span className="mt-1 block text-xs text-[#A39E98]">
                  {edu.location}
                </span>
              </div>

              <div className="md:col-span-6">
                <h3 className="editorial-display text-xl font-medium tracking-[-0.015em] text-[#F4F0E8] sm:text-2xl">
                  {edu.institution}
                </h3>
                <p className="mt-1.5 text-sm text-[#F4F0E8]/78 sm:text-base">
                  {edu.degree}
                  {edu.board ? (
                    <span className="text-[#A39E98]"> — {edu.board}</span>
                  ) : null}
                </p>
              </div>

              <div className="flex items-baseline gap-3 md:col-span-3 md:flex-col md:items-end md:gap-0 md:text-right">
                <span className="editorial-display text-[10px] font-medium tracking-[0.2em] text-[#A39E98] uppercase">
                  {edu.scoreLabel}
                </span>
                <span className="editorial-serif text-4xl font-normal text-[#F4F0E8] sm:text-5xl">
                  {edu.scoreValue}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
