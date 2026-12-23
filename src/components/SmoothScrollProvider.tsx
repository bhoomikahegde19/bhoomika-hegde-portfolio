"use client";

import React from "react";

/**
 * ScrollProvider intentionally uses native browser scrolling with zero
 * artificial inertia, interpolation, or scroll hijacking.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const headerOffset = 72;
  const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
  window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "auto" });
}
