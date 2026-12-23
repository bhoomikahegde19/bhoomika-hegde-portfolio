"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Brain,
  Sparkles,
  Layers,
  Globe,
  Database,
  Wrench,
  Cpu,
} from "lucide-react";
import { SKILL_CATEGORIES, type SkillIconKey } from "@/data/skills";

const ICON_MAP: Record<SkillIconKey, React.ComponentType<{ className?: string }>> = {
  code: Code2,
  brain: Brain,
  sparkles: Sparkles,
  layers: Layers,
  globe: Globe,
  database: Database,
  wrench: Wrench,
  cpu: Cpu,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="bg-[#F4F0E8] py-20 text-[#141414] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 border-b border-[#141414]/14 pb-5">
          <h2 className="editorial-display text-3xl font-medium tracking-[-0.025em] text-[#141414] sm:text-4xl lg:text-5xl">
            Technical Skills
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = ICON_MAP[category.icon];
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.15) }}
                className="flex flex-col border border-[#141414]/14 bg-[#FAF7F2] p-6 transition-colors duration-200 hover:border-[#B79A70] sm:p-7"
              >
                <div className="mb-4 flex items-center gap-3 border-b border-[#141414]/10 pb-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#B79A70]/60 bg-[#F4F0E8] text-[#702D3D]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <h3 className="editorial-display text-lg font-medium tracking-[-0.01em] text-[#141414]">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="editorial-display border border-[#141414]/14 bg-[#F4F0E8] px-3 py-1.5 text-xs font-medium text-[#141414]/90 transition-colors duration-150 hover:border-[#702D3D] hover:text-[#702D3D]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
