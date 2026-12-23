"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Mail,
  Phone,
  Copy,
  Check,
  Download,
  ArrowUp,
  Github,
  Linkedin,
  Code2,
  MapPin,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { scrollToTop } from "./SmoothScrollProvider";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [showComposer, setShowComposer] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const composerRef = useRef<HTMLFormElement>(null);

  const toggleComposer = () => {
    setShowComposer((prev) => {
      const next = !prev;
      if (next) {
        setTimeout(() => {
          composerRef.current?.scrollIntoView({ behavior: "auto", block: "nearest" });
        }, 120);
      }
      return next;
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = PROFILE.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleOpenMailClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !message.trim()) {
      setError("Please include your name and a brief message before opening your mail client.");
      return;
    }
    setError("");
    const finalSubject = subject.trim() || `Portfolio Inquiry from ${senderName.trim()}`;
    const body = `${message.trim()}\n\n— ${senderName.trim()}`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      finalSubject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <footer
      id="contact"
      className="border-t border-[#B79A70]/30 bg-[#141414] pt-20 pb-10 text-[#F4F0E8] sm:pt-24 lg:pt-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 border-b border-[#F4F0E8]/14 pb-5">
          <h2 className="editorial-display text-3xl font-medium tracking-[-0.025em] text-[#F4F0E8] sm:text-4xl lg:text-5xl">
            Contact
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h3 className="editorial-display text-[clamp(2.2rem,5vw,4.5rem)] leading-[0.98] font-medium tracking-[-0.03em] text-[#F4F0E8]">
              Let&apos;s build something{" "}
              <span className="editorial-serif font-normal italic text-[#B79A70]">
                intelligent.
              </span>
            </h3>
            <p className="mt-5 max-w-xl text-base leading-[1.72] text-[#A39E98]">
              Interested in collaborating, discussing AI projects, or exploring software engineering opportunities? Feel free to reach out.
            </p>
          </div>

          <div className="flex flex-col gap-3 border-l border-[#B79A70]/45 pl-6 lg:col-span-5">
            <p className="editorial-display text-lg font-medium text-[#F4F0E8]">
              {PROFILE.name}
            </p>
            <p className="inline-flex items-center gap-1.5 text-sm text-[#A39E98]">
              <MapPin className="h-3.5 w-3.5 text-[#B79A70]" />
              {PROFILE.location}
            </p>
            <a
              href={PROFILE.emailHref}
              className="editorial-display cursor-pointer break-all text-sm font-medium text-[#F4F0E8] underline decoration-[#B79A70]/50 underline-offset-4 transition-colors hover:text-[#B79A70]"
            >
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.phoneHref}
              className="editorial-display cursor-pointer text-sm font-medium text-[#F4F0E8]/85 transition-colors hover:text-[#B79A70]"
            >
              {PROFILE.phone}
            </a>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-wrap items-center gap-3 border-y border-[#F4F0E8]/14 py-7">
          <a
            href={PROFILE.emailHref}
            className="editorial-display inline-flex cursor-pointer items-center gap-2 bg-[#702D3D] px-5 py-3 text-xs font-medium tracking-[0.14em] text-[#F4F0E8] uppercase transition-colors duration-200 hover:bg-[#B79A70] hover:text-[#141414]"
          >
            <Mail className="h-4 w-4" />
            Email Me
          </a>

          <a
            href={PROFILE.phoneHref}
            className="editorial-display inline-flex cursor-pointer items-center gap-2 border border-[#F4F0E8]/28 px-5 py-3 text-xs font-medium tracking-[0.14em] text-[#F4F0E8] uppercase transition-colors duration-200 hover:border-[#B79A70] hover:text-[#B79A70]"
          >
            <Phone className="h-4 w-4" />
            Call Me
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="editorial-display inline-flex cursor-pointer items-center gap-2 border border-[#F4F0E8]/28 px-5 py-3 text-xs font-medium tracking-[0.14em] text-[#F4F0E8] uppercase transition-colors duration-200 hover:border-[#B79A70] hover:text-[#B79A70]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#B79A70]" />
                Email Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy Email
              </>
            )}
          </button>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-display inline-flex cursor-pointer items-center gap-2 border border-[#F4F0E8]/28 px-5 py-3 text-xs font-medium tracking-[0.14em] text-[#F4F0E8] uppercase transition-colors duration-200 hover:border-[#B79A70] hover:text-[#B79A70]"
          >
            <Linkedin className="h-4 w-4" />
            LinkedIn
          </a>

          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFilename}
            className="editorial-display inline-flex cursor-pointer items-center gap-2 border border-[#B79A70]/65 px-5 py-3 text-xs font-medium tracking-[0.14em] text-[#B79A70] uppercase transition-colors duration-200 hover:bg-[#B79A70] hover:text-[#141414]"
          >
            <Download className="h-4 w-4" />
            Download Resume
          </a>

          <button
            type="button"
            onClick={toggleComposer}
            className="editorial-display cursor-pointer border-b border-[#B79A70] px-1 py-2 text-xs font-medium tracking-[0.14em] text-[#B79A70] uppercase transition-opacity hover:opacity-80 lg:ml-auto"
          >
            {showComposer ? "Hide Message Form" : "Write a Message"}
          </button>
        </div>

        {/* Validated client-side mailto draft form */}
        <AnimatePresence>
          {showComposer && (
            <motion.form
              ref={composerRef}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onSubmit={handleOpenMailClient}
              className="border-b border-[#F4F0E8]/14 py-7"
            >
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="editorial-display mb-1.5 block text-[11px] tracking-[0.14em] text-[#B79A70] uppercase"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Alex Sharma"
                    className="w-full border border-[#F4F0E8]/20 bg-[#1C1A19] px-4 py-2.5 text-sm text-[#F4F0E8] placeholder-[#77736F] focus:border-[#B79A70] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="editorial-display mb-1.5 block text-[11px] tracking-[0.14em] text-[#B79A70] uppercase"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="AI/ML Engineering Opportunity"
                    className="w-full border border-[#F4F0E8]/20 bg-[#1C1A19] px-4 py-2.5 text-sm text-[#F4F0E8] placeholder-[#77736F] focus:border-[#B79A70] focus:outline-none"
                  />
                </div>
                <div className="md:col-span-2">
                  <label
                    htmlFor="contact-message"
                    className="editorial-display mb-1.5 block text-[11px] tracking-[0.14em] text-[#B79A70] uppercase"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a brief note about your team, project, or opportunity..."
                    className="w-full resize-none border border-[#F4F0E8]/20 bg-[#1C1A19] px-4 py-2.5 text-sm text-[#F4F0E8] placeholder-[#77736F] focus:border-[#B79A70] focus:outline-none"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 md:col-span-2">
                  <p className="text-xs text-[#A39E98]">
                    {error ? (
                      <span className="text-[#E09F87]">{error}</span>
                    ) : (
                      "Opens your default email client with this draft pre-filled."
                    )}
                  </p>
                  <button
                    type="submit"
                    className="editorial-display inline-flex cursor-pointer items-center gap-2 bg-[#F4F0E8] px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#141414] uppercase transition-colors hover:bg-[#B79A70]"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Open in Email App
                  </button>
                </div>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Footer Bottom Row */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-display inline-flex cursor-pointer items-center gap-1.5 text-xs tracking-[0.12em] text-[#A39E98] uppercase transition-colors hover:text-[#F4F0E8]"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-display inline-flex cursor-pointer items-center gap-1.5 text-xs tracking-[0.12em] text-[#A39E98] uppercase transition-colors hover:text-[#F4F0E8]"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
            </a>
            <a
              href={PROFILE.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-display inline-flex cursor-pointer items-center gap-1.5 text-xs tracking-[0.12em] text-[#A39E98] uppercase transition-colors hover:text-[#F4F0E8]"
            >
              <Code2 className="h-3.5 w-3.5" />
              LeetCode
            </a>
          </div>

          <p className="text-xs text-[#77736F]">
            © {new Date().getFullYear()} {PROFILE.name}. Bengaluru, India.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="editorial-display inline-flex cursor-pointer items-center gap-2 border border-[#F4F0E8]/20 px-4 py-2 text-[11px] font-medium tracking-[0.14em] text-[#F4F0E8] uppercase transition-colors hover:border-[#B79A70] hover:text-[#B79A70]"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
