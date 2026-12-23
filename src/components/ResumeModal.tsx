"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Download, ExternalLink } from "lucide-react";
import { PROFILE } from "@/data/profile";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Resume Viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[85] flex flex-col bg-[#141414]/95 text-[#F4F0E8] backdrop-blur-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F4F0E8]/14 px-5 py-4 sm:px-8">
            <div>
              <h3 className="editorial-display text-sm font-medium text-[#F4F0E8] sm:text-base">
                Bhoomika Hegde — Resume (PDF)
              </h3>
            </div>
            <div className="flex items-center gap-2.5">
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-display inline-flex cursor-pointer items-center gap-2 border border-[#F4F0E8]/25 px-4 py-2 text-[11px] font-medium tracking-[0.12em] uppercase transition-colors hover:border-[#B79A70] hover:text-[#B79A70]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Open Tab
              </a>
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                className="editorial-display inline-flex cursor-pointer items-center gap-2 bg-[#702D3D] px-4 py-2 text-[11px] font-medium tracking-[0.12em] text-[#F4F0E8] uppercase transition-colors hover:bg-[#B79A70] hover:text-[#141414]"
              >
                <Download className="h-3.5 w-3.5" />
                Download PDF
              </a>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume viewer"
                className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#F4F0E8]/25 text-[#F4F0E8] transition-colors hover:bg-[#702D3D]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-3 p-4 sm:p-6">
            <iframe
              src={`${PROFILE.resumeUrl}#view=FitH`}
              title="Bhoomika Hegde Resume PDF"
              className="h-full min-h-[420px] w-full flex-1 border border-[#B79A70]/35 bg-[#F4F0E8]"
            />
            <p className="text-center text-[11px] text-[#A39E98]">
              If your browser does not preview PDFs inline, use{" "}
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer text-[#B79A70] underline underline-offset-2 hover:text-[#F4F0E8]"
              >
                Open Tab
              </a>{" "}
              or{" "}
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                className="cursor-pointer text-[#B79A70] underline underline-offset-2 hover:text-[#F4F0E8]"
              >
                Download PDF
              </a>
              .
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
