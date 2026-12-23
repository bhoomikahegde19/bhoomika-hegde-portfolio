"use client";

import React from "react";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-[#141414] py-20 text-[#F4F0E8] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.3 }}
          className="mb-10 border-b border-[#F4F0E8]/14 pb-5"
        >
          <h2 className="editorial-display text-3xl font-medium tracking-[-0.025em] text-[#F4F0E8] sm:text-4xl lg:text-5xl">
            About Me
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-5 text-base leading-[1.78] text-[#F4F0E8]/82 sm:text-[17px] lg:col-span-7">
            {PROFILE.aboutParagraphs.map((para, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? "text-lg leading-[1.68] text-[#F4F0E8] sm:text-xl"
                    : ""
                }
              >
                {para}
              </p>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-6 border-t border-[#F4F0E8]/14 pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
            {PROFILE.highlights.map((item) => (
              <div key={item.label} className="flex flex-col">
                <span className="editorial-serif text-3xl font-normal text-[#B79A70] sm:text-4xl">
                  {item.value}
                </span>
                <span className="editorial-display mt-1.5 text-xs font-medium tracking-[0.12em] text-[#F4F0E8] uppercase">
                  {item.label}
                </span>
                <p className="mt-1 text-xs leading-relaxed text-[#A39E98]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
