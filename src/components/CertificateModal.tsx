"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ExternalLink,
  Download,
  ShieldCheck,
  Info,
} from "lucide-react";
import type { CertificateItem } from "@/data/certificates";

interface CertificateModalProps {
  certificates: CertificateItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export function CertificateModal({
  certificates,
  activeIndex,
  onClose,
  onNavigate,
}: CertificateModalProps) {
  const [zoomState, setZoomState] = useState<{ index: number | null; value: number }>({
    index: activeIndex,
    value: 1,
  });

  const cert = activeIndex !== null ? certificates[activeIndex] : null;
  const zoom = zoomState.index === activeIndex ? zoomState.value : 1;
  const setZoom = (updater: number | ((z: number) => number)) => {
    setZoomState((prev) => {
      const current = prev.index === activeIndex ? prev.value : 1;
      const next = typeof updater === "function" ? updater(current) : updater;
      return { index: activeIndex, value: next };
    });
  };

  useEffect(() => {
    if (activeIndex === null) return;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        onNavigate((activeIndex + 1) % certificates.length);
      }
      if (e.key === "ArrowLeft") {
        onNavigate((activeIndex - 1 + certificates.length) % certificates.length);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeIndex, certificates.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {cert && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[80] flex flex-col bg-[#141414]/96 text-[#F4F0E8] backdrop-blur-sm"
        >
          {/* Top toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F4F0E8]/12 px-4 py-3.5 sm:px-8">
            <div className="min-w-0">
              <h3
                id="cert-modal-title"
                className="editorial-display truncate text-sm font-medium text-[#F4F0E8] sm:text-base"
              >
                {cert.title}
              </h3>
              <p className="truncate text-xs text-[#A39E98]">
                {cert.issuer} · {cert.date}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden items-center border border-[#F4F0E8]/20 sm:flex">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                  aria-label="Zoom out"
                  className="cursor-pointer p-2 text-[#F4F0E8]/80 transition-colors hover:bg-[#F4F0E8]/10 hover:text-[#F4F0E8]"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
                <span className="editorial-display w-12 text-center text-[11px] tabular-nums text-[#B79A70]">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(2.25, Number((z + 0.25).toFixed(2))))}
                  aria-label="Zoom in"
                  className="cursor-pointer p-2 text-[#F4F0E8]/80 transition-colors hover:bg-[#F4F0E8]/10 hover:text-[#F4F0E8]"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom(1)}
                  aria-label="Reset zoom"
                  className="cursor-pointer border-l border-[#F4F0E8]/20 p-2 text-[#F4F0E8]/80 transition-colors hover:bg-[#F4F0E8]/10 hover:text-[#F4F0E8]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate viewer"
                className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#F4F0E8]/25 text-[#F4F0E8] transition-colors hover:border-[#B79A70] hover:bg-[#702D3D]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Center Preview */}
          <div className="relative flex flex-1 items-center justify-center overflow-auto p-4 sm:p-8">
            <button
              type="button"
              onClick={() =>
                onNavigate((activeIndex - 1 + certificates.length) % certificates.length)
              }
              aria-label="Previous certificate"
              className="fixed top-1/2 left-3 z-20 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center border border-[#B79A70]/45 bg-[#141414]/85 text-[#F4F0E8] transition-colors hover:bg-[#702D3D] md:flex lg:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div
              className="m-auto border border-[#B79A70]/50 bg-white p-1.5 shadow-2xl transition-transform duration-200 sm:p-2"
              style={{
                transform: `scale(${zoom})`,
                transformOrigin: "top center",
              }}
            >
              <img
                src={cert.previewPath}
                alt={`${cert.title} certificate issued by ${cert.issuer}`}
                loading="eager"
                className="max-h-[68vh] w-auto max-w-[90vw] object-contain md:max-w-[78vw]"
              />
            </div>

            <button
              type="button"
              onClick={() => onNavigate((activeIndex + 1) % certificates.length)}
              aria-label="Next certificate"
              className="fixed top-1/2 right-3 z-20 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center border border-[#B79A70]/45 bg-[#141414]/85 text-[#F4F0E8] transition-colors hover:bg-[#702D3D] md:flex lg:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Bottom Actions */}
          <div className="border-t border-[#F4F0E8]/12 bg-[#141414] px-4 py-4 sm:px-8">
            <div className="mx-auto flex max-w-[1360px] flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-1">
                {cert.note && (
                  <p className="flex items-start gap-1.5 text-xs text-[#CBB492]">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>{cert.note}</span>
                  </p>
                )}
                {cert.verificationPortalNote && (
                  <p className="flex items-start gap-1.5 text-xs text-[#A39E98]">
                    <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B79A70]" />
                    <span>{cert.verificationPortalNote}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="flex items-center gap-1.5 md:hidden">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate((activeIndex - 1 + certificates.length) % certificates.length)
                    }
                    aria-label="Previous certificate"
                    className="cursor-pointer border border-[#F4F0E8]/25 p-2 text-[#F4F0E8]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate((activeIndex + 1) % certificates.length)}
                    aria-label="Next certificate"
                    className="cursor-pointer border border-[#F4F0E8]/25 p-2 text-[#F4F0E8]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-display inline-flex cursor-pointer items-center gap-2 border border-[#B79A70] bg-[#702D3D] px-4 py-2 text-[11px] font-medium tracking-[0.12em] text-[#F4F0E8] uppercase transition-colors hover:bg-[#B79A70] hover:text-[#141414]"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {cert.verifyLabel || "Verify Credential"}
                  </a>
                )}

                <a
                  href={cert.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-display inline-flex cursor-pointer items-center gap-2 border border-[#F4F0E8]/25 px-4 py-2 text-[11px] font-medium tracking-[0.12em] text-[#F4F0E8] uppercase transition-colors hover:border-[#B79A70] hover:text-[#B79A70]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open Original PDF
                </a>

                <a
                  href={cert.pdfPath}
                  download={cert.downloadName}
                  className="editorial-display inline-flex cursor-pointer items-center gap-2 bg-[#F4F0E8] px-4 py-2 text-[11px] font-medium tracking-[0.12em] text-[#141414] uppercase transition-colors hover:bg-[#B79A70]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
