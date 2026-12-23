"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, Calendar, ArrowUpRight } from "lucide-react";
import { EXPERIENCES } from "@/data/experience";

export function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const [activeNodes, setActiveNodes] = useState<Record<string, boolean>>({});

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="bg-[#F4F0E8] py-20 text-[#141414] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 border-b border-[#141414]/14 pb-5">
          <h2 className="editorial-display text-3xl font-medium tracking-[-0.025em] text-[#141414] sm:text-4xl lg:text-5xl">
            Experience
          </h2>
        </div>

        <div ref={timelineRef} className="relative space-y-12 pl-7 sm:pl-12 lg:space-y-16">
          {/* Base hairline spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] w-[1.5px] bg-[#B79A70]/30 sm:left-[9px]"
          />
          {/* Subtle scroll-progress burgundy spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: "top center" }}
            className="absolute top-2 bottom-2 left-[7px] w-[1.5px] bg-[#702D3D] sm:left-[9px]"
          />

          {EXPERIENCES.map((exp, idx) => {
            const isHighlighted = Boolean(activeNodes[exp.id]);
            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                onViewportEnter={() =>
                  setActiveNodes((prev) =>
                    prev[exp.id] ? prev : { ...prev, [exp.id]: true }
                  )
                }
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative border-b border-[#141414]/12 pb-12 last:border-b-0 last:pb-0"
              >
                {/* Circular milestone marker gently highlights on viewport entry */}
                <span
                  aria-hidden="true"
                  className={`absolute top-2 -left-[27px] h-3.5 w-3.5 rounded-full border-2 transition-colors duration-400 sm:-left-[45px] sm:h-4 sm:w-4 ${
                    isHighlighted
                      ? "border-[#702D3D] bg-[#702D3D]"
                      : "border-[#B79A70] bg-[#F4F0E8]"
                  }`}
                />

                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="editorial-display text-2xl font-medium tracking-[-0.02em] text-[#141414] sm:text-3xl">
                      {exp.company}
                    </h3>
                    <p className="editorial-serif mt-0.5 text-xl italic text-[#702D3D]">
                      {exp.role}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1 sm:items-end">
                    <span className="editorial-display inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.1em] text-[#141414] uppercase">
                      <Calendar className="h-3.5 w-3.5 text-[#702D3D]" />
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#77736F]">
                      <MapPin className="h-3.5 w-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="mt-4 max-w-3xl text-base leading-[1.72] text-[#141414]/82">
                  {exp.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="editorial-display border border-[#141414]/18 bg-[#EBE4D7]/70 px-3 py-1 text-[11px] font-medium text-[#141414]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {exp.highlights.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-sm leading-relaxed text-[#141414]/80"
                    >
                      <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#702D3D]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {exp.note && (
                  <p className="mt-5 border-l-2 border-[#B79A70] pl-3 text-xs italic text-[#77736F]">
                    {exp.note}
                  </p>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
