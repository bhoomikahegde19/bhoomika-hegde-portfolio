"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Globe } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="bg-[#141414] py-20 text-[#F4F0E8] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 border-b border-[#F4F0E8]/14 pb-5">
          <h2 className="editorial-display text-3xl font-medium tracking-[-0.025em] text-[#F4F0E8] sm:text-4xl lg:text-5xl">
            Featured Projects
          </h2>
        </div>

        <div className="space-y-20 lg:space-y-28">
          {projects.map((project, index) => {
            const imageLeft = index % 2 === 0;
            const hasPrimary = Boolean(project.primaryUrl);
            const isLive = project.primaryType === "live";

            const mediaNode = (
              <div className="flex flex-col">
                <div className="group relative overflow-hidden border border-[#F4F0E8]/14 bg-[#1A1817]">
                  {hasPrimary ? (
                    <a
                      href={project.primaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title}`}
                      className="block cursor-pointer"
                    >
                      <div className="aspect-video w-full overflow-hidden bg-[#141414]">
                        <img
                          src={project.image}
                          alt={project.imageAlt}
                          loading="eager"
                          className="h-full w-full object-contain object-center transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                        />
                      </div>
                    </a>
                  ) : (
                    <div className="aspect-video w-full overflow-hidden bg-[#141414]">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        loading="eager"
                        className="h-full w-full object-contain object-center"
                      />
                    </div>
                  )}
                </div>
                <span className="mt-2.5 text-[11px] tracking-[0.06em] text-[#A39E98]">
                  Conceptual visual
                </span>
              </div>
            );

            const contentNode = (
              <div className="flex flex-col justify-center">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="editorial-display text-xs font-medium tracking-[0.14em] text-[#B79A70] uppercase">
                    {project.category}
                  </span>
                  {isLive && (
                    <span className="editorial-display border border-[#B79A70]/50 bg-[#B79A70]/10 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.12em] text-[#B79A70] uppercase">
                      Live App
                    </span>
                  )}
                  {project.metricBadge && (
                    <span className="editorial-display border border-[#702D3D] bg-[#702D3D]/40 px-2.5 py-0.5 text-[11px] font-medium text-[#F4F0E8]">
                      {project.metricBadge}
                    </span>
                  )}
                </div>

                <h3 className="editorial-display mt-3 text-2xl leading-[1.18] font-medium tracking-[-0.02em] text-[#F4F0E8] sm:text-3xl">
                  {hasPrimary ? (
                    <a
                      href={project.primaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cursor-pointer transition-colors duration-150 hover:text-[#B79A70]"
                    >
                      {project.title}
                    </a>
                  ) : (
                    project.title
                  )}
                </h3>

                <p className="mt-4 text-sm leading-[1.75] text-[#F4F0E8]/78 sm:text-base">
                  {project.shortDescription}
                </p>

                <ul className="mt-5 space-y-2 text-sm text-[#A39E98]">
                  {project.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B79A70]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="editorial-display border border-[#F4F0E8]/16 bg-[#F4F0E8]/[0.04] px-3 py-1 text-xs font-medium text-[#F4F0E8]/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {(hasPrimary || (isLive && project.githubUrl)) && (
                  <div className="mt-7 flex flex-wrap items-center gap-3.5 border-t border-[#F4F0E8]/12 pt-5">
                    {hasPrimary && (
                      <a
                        href={project.primaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-display inline-flex cursor-pointer items-center gap-2 bg-[#702D3D] px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#F4F0E8] uppercase transition-colors duration-200 hover:bg-[#B79A70] hover:text-[#141414]"
                      >
                        {isLive ? (
                          <Globe className="h-3.5 w-3.5" />
                        ) : (
                          <Github className="h-3.5 w-3.5" />
                        )}
                        {isLive ? "Visit Live App" : "View GitHub"}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}

                    {isLive && project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-display inline-flex cursor-pointer items-center gap-2 border border-[#B79A70]/60 px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#B79A70] uppercase transition-colors duration-200 hover:bg-[#B79A70] hover:text-[#141414]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub Repo
                      </a>
                    )}
                  </div>
                )}
              </div>
            );

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 items-center gap-8 border-b border-[#F4F0E8]/10 pb-20 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-12 lg:pb-24"
              >
                {/* Alternating desktop layout; image always on top on mobile */}
                <div
                  className={`lg:col-span-7 ${
                    imageLeft ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  {mediaNode}
                </div>
                <div
                  className={`lg:col-span-5 ${
                    imageLeft ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  {contentNode}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
