"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, FileText } from "lucide-react";
import { scrollToSection } from "./SmoothScrollProvider";

interface NavbarProps {
  onOpenResume: () => void;
}

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

const DARK_SECTIONS = new Set(["about", "projects", "education", "contact"]);

export function Navbar({ onOpenResume }: NavbarProps) {
  const [active, setActive] = useState("home");
  const [isDarkBg, setIsDarkBg] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);

      const probeY = y + 96;
      let currentActive = "home";
      let currentDark = false;

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.offsetTop;
        const height = el.offsetHeight;
        if (probeY >= top && probeY < top + height) {
          currentActive = item.id;
          currentDark = DARK_SECTIONS.has(item.id);
        }
      }

      setActive(currentActive);
      setIsDarkBg(currentDark);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-200 ${
          scrolled
            ? isDarkBg
              ? "border-b border-[#F4F0E8]/12 bg-[#141414]/95 text-[#F4F0E8] backdrop-blur-sm"
              : "border-b border-[#141414]/12 bg-[#F4F0E8]/95 text-[#141414] backdrop-blur-sm"
            : "border-b border-transparent bg-[#F4F0E8]/85 text-[#141414] backdrop-blur-xs"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-5 sm:h-[72px] sm:px-8 lg:px-12">
          {/* BH Monogram + Name */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("home");
            }}
            className="group flex cursor-pointer items-center gap-3"
            aria-label="Bhoomika Hegde Home"
          >
            <span
              className={`relative flex h-9 w-9 items-center justify-center border transition-colors duration-200 ${
                isDarkBg && scrolled
                  ? "border-[#B79A70]/65 text-[#F4F0E8] group-hover:border-[#B79A70] group-hover:bg-[#702D3D]"
                  : "border-[#141414]/40 text-[#141414] group-hover:border-[#141414] group-hover:bg-[#141414] group-hover:text-[#F4F0E8]"
              }`}
            >
              <span className="editorial-serif text-sm font-semibold tracking-[0.06em]">
                BH
              </span>
              <span className="absolute -bottom-[1px] left-1/2 h-[2px] w-3 -translate-x-1/2 bg-[#702D3D]" />
            </span>
            <span className="editorial-display hidden text-xs font-medium tracking-[0.18em] uppercase sm:inline-block">
              Bhoomika Hegde
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-6 lg:flex xl:gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`editorial-display relative cursor-pointer py-1 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors duration-150 ${
                    isActive
                      ? isDarkBg && scrolled
                        ? "text-[#B79A70]"
                        : "text-[#702D3D]"
                      : isDarkBg && scrolled
                      ? "text-[#F4F0E8]/75 hover:text-[#F4F0E8]"
                      : "text-[#141414]/70 hover:text-[#141414]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className={`absolute right-0 -bottom-0.5 left-0 h-[1.5px] ${
                        isDarkBg && scrolled ? "bg-[#B79A70]" : "bg-[#702D3D]"
                      }`}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenResume}
              className={`editorial-display hidden cursor-pointer items-center gap-2 border px-4 py-2 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors duration-200 sm:inline-flex ${
                isDarkBg && scrolled
                  ? "border-[#B79A70]/60 text-[#F4F0E8] hover:border-[#B79A70] hover:bg-[#B79A70] hover:text-[#141414]"
                  : "border-[#141414]/35 text-[#141414] hover:border-[#702D3D] hover:bg-[#702D3D] hover:text-[#F4F0E8]"
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              Resume
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className={`flex h-10 w-10 cursor-pointer items-center justify-center border transition-colors duration-150 lg:hidden ${
                isDarkBg && scrolled
                  ? "border-[#F4F0E8]/25 text-[#F4F0E8]"
                  : "border-[#141414]/25 text-[#141414]"
              }`}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Thin scroll progress indicator */}
        <div
          aria-hidden="true"
          className="h-[1.5px] w-full origin-left bg-[#B79A70]"
          style={{ transform: `scaleX(${progress})` }}
        />
      </header>

      {/* Mobile Full-screen Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[55] flex flex-col justify-between bg-[#141414] px-6 py-6 text-[#F4F0E8] lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#F4F0E8]/12 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center border border-[#B79A70]/60">
                  <span className="editorial-serif text-sm font-semibold">BH</span>
                </span>
                <span className="editorial-display text-xs tracking-[0.18em] uppercase text-[#B79A70]">
                  Menu
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 cursor-pointer items-center justify-center border border-[#F4F0E8]/25 text-[#F4F0E8]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav aria-label="Mobile Navigation" className="my-auto flex flex-col gap-2 py-6">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`editorial-display cursor-pointer border-b border-[#F4F0E8]/10 py-3 text-2xl font-medium transition-colors ${
                    active === item.id ? "text-[#B79A70]" : "text-[#F4F0E8]"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-col gap-3 border-t border-[#F4F0E8]/12 pt-5">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenResume();
                }}
                className="editorial-display flex w-full cursor-pointer items-center justify-center gap-2 bg-[#702D3D] px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#F4F0E8] uppercase"
              >
                <FileText className="h-4 w-4" />
                View / Download Resume
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
