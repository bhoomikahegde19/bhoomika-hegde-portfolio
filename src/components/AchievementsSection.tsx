"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Eye, Award, Users, Music, HeartHandshake } from "lucide-react";
import { CERTIFICATES } from "@/data/certificates";
import { ACHIEVEMENTS, type AchievementItem } from "@/data/achievements";
import { CertificateModal } from "./CertificateModal";

const MOTIF_ICONS: Record<
  AchievementItem["motif"],
  React.ComponentType<{ className?: string }>
> = {
  stage: Award,
  hackathon: Users,
  rhythm: Music,
  service: HeartHandshake,
};

export function AchievementsSection() {
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  return (
    <section
      id="achievements"
      className="bg-[#F4F0E8] py-20 text-[#141414] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Main Section Heading */}
        <div className="mb-12 border-b border-[#141414]/14 pb-5">
          <h2 className="editorial-display text-3xl font-medium tracking-[-0.025em] text-[#141414] sm:text-4xl lg:text-5xl">
            Achievements &amp; Certifications
          </h2>
        </div>

        {/* Subsection: Certifications (Static 3 / 2 / 1 Grid) */}
        <div>
          <h3 className="editorial-display mb-7 text-xl font-medium tracking-[-0.015em] text-[#702D3D] sm:text-2xl">
            Certifications
          </h3>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATES.map((cert, idx) => (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.15) }}
                className="group flex flex-col justify-between border border-[#141414]/15 bg-[#FAF7F2] transition-colors duration-200 hover:border-[#B79A70]"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setModalIndex(idx)}
                    aria-label={`View certificate: ${cert.title}`}
                    className="block w-full cursor-pointer overflow-hidden border-b border-[#141414]/10 bg-white p-2"
                  >
                    <div className="aspect-[1.414/1] w-full overflow-hidden bg-white">
                      <img
                        src={cert.previewPath}
                        alt={`${cert.title} certificate issued by ${cert.issuer}`}
                        loading="eager"
                        className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                      />
                    </div>
                  </button>

                  <div className="p-5 pb-4">
                    <h4 className="editorial-display text-base leading-snug font-medium text-[#141414]">
                      {cert.title}
                    </h4>
                    <p className="editorial-serif mt-1.5 text-base italic text-[#702D3D]">
                      {cert.issuer}
                    </p>
                    <p className="mt-1.5 text-xs text-[#77736F]">
                      {cert.date} · {cert.type}
                    </p>
                    {cert.note && (
                      <p className="mt-2.5 border-l-2 border-[#B79A70] pl-2.5 text-[11px] leading-relaxed text-[#77736F]">
                        {cert.note}
                      </p>
                    )}
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => setModalIndex(idx)}
                    className="editorial-display inline-flex w-full cursor-pointer items-center justify-center gap-2 border border-[#141414]/25 bg-transparent px-4 py-2.5 text-xs font-medium tracking-[0.12em] text-[#141414] uppercase transition-colors duration-200 hover:border-[#702D3D] hover:bg-[#702D3D] hover:text-[#F4F0E8]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View Certificate
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Subsection: Extracurricular Activities */}
        <div className="mt-20 border-t border-[#141414]/14 pt-16">
          <h3 className="editorial-display mb-7 text-xl font-medium tracking-[-0.015em] text-[#702D3D] sm:text-2xl">
            Extracurricular Activities
          </h3>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {ACHIEVEMENTS.map((item, idx) => {
              const Icon = MOTIF_ICONS[item.motif];
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.3, delay: idx * 0.04 }}
                  className="flex flex-col justify-between border border-[#141414]/15 bg-[#FAF7F2] p-6 transition-colors duration-200 hover:border-[#B79A70] sm:p-7"
                >
                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#B79A70]/60 bg-[#F4F0E8] text-[#702D3D]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <h4 className="editorial-display text-lg font-medium text-[#141414] sm:text-xl">
                          {item.title}
                        </h4>
                        <p className="editorial-serif text-base italic text-[#702D3D]">
                          {item.role}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm leading-[1.72] text-[#141414]/80 sm:text-[15px]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-[#141414]/10 pt-4">
                    {item.highlights.map((h) => (
                      <span
                        key={h}
                        className="editorial-display border border-[#141414]/14 bg-[#F4F0E8] px-2.5 py-1 text-[11px] font-medium text-[#141414]/85"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>

      <CertificateModal
        certificates={CERTIFICATES}
        activeIndex={modalIndex}
        onClose={() => setModalIndex(null)}
        onNavigate={(next) => setModalIndex(next)}
      />
    </section>
  );
}
