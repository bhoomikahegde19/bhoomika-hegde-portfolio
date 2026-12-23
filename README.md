# Bhoomika Hegde — Personal Portfolio

A refined, editorial personal portfolio for **Bhoomika Hegde**, Artificial Intelligence & Machine Learning engineering student at Dayananda Sagar College of Engineering, Bengaluru.

Built with a warm ivory (`#F4F0E8`), obsidian black (`#141414`), deep burgundy (`#702D3D`), and muted champagne-gold (`#B79A70`) visual system, native browser scrolling, subtle purposeful animations, and full responsiveness across desktop, tablet, and mobile devices.

---

## Technology Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript 5
- **UI**: React 19 & Tailwind CSS v4
- **Icons**: Lucide React
- **Motion**: Framer Motion (subtle viewport reveals & scroll-linked Experience timeline, honoring `prefers-reduced-motion`)
- **Typography**: `Space Grotesk`, `Cormorant Garamond`, and `Manrope` via `next/font/google`

---

## Key Features

- **Navigation**: Adaptive theme-aware header with `BH` monogram, section indicators, scroll progress bar, Resume modal button, and mobile drawer.
- **Hero**: Unaltered original portrait with aligned champagne-gold frame, clear CTAs (`View My Work`, `Download Resume`, `Get In Touch`), GitHub & LinkedIn links.
- **About Me**: Factual bio and summary highlights (`02` Industry Experiences, `07` Featured Projects, `AI & ML`, `2027`).
- **Experience**: Vertical timeline with subtle scroll-driven burgundy progress line connecting **Rockwell Automation** and **InnoKnowvex**.
- **Featured Projects**: Alternating vertical showcase featuring 7 custom 16:9 conceptual visuals, key highlights, tech stacks, **3 live applications**, and verified public GitHub repositories.
- **Technical Skills**: Clean static 2-column grid indexing all 8 resume skill categories.
- **Education**: Academic timeline for DSCE (`9.03` CGPA), Jnanasudha PU College (`95.8%`), and St Michael's Convent High School (`97.3%`).
- **Achievements & Certifications**: Responsive static gallery of 6 authentic certificates (high-resolution previews rendered directly from the original PDFs, with zoom, prev/next, Open Original PDF, Download, and Coursera verification link) plus 4 extracurricular activities.
- **Contact & Resume Viewer**: Direct `mailto:` / `tel:`, copy email feedback, LinkedIn, GitHub, LeetCode, validated mail-draft composer, embedded PDF Resume viewer, and PDF downloads.

---

## Project Directory Structure

```text
├── public/
│   ├── certificates/
│   │   ├── pdfs/               # 6 original certificate PDFs
│   │   └── previews/           # 6 high-resolution PNG previews
│   ├── images/
│   │   ├── profile.jpg         # Original untouched portrait
│   │   └── projects/           # 7 bespoke 16:9 conceptual visuals
│   └── resume/
│       └── Bhoomika_Hegde_Resume.pdf
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── icon.svg
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── AboutSection.tsx
│   │   ├── AchievementsSection.tsx
│   │   ├── CertificateModal.tsx
│   │   ├── ContactSection.tsx
│   │   ├── EducationSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── Navbar.tsx
│   │   ├── PortfolioApp.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ResumeModal.tsx
│   │   ├── SkillsSection.tsx
│   │   └── SmoothScrollProvider.tsx
│   └── data/
│       ├── achievements.ts
│       ├── certificates.ts
│       ├── education.ts
│       ├── experience.ts
│       ├── profile.ts
│       ├── projects.ts
│       └── skills.ts
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
└── tsconfig.json
```

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Build

```bash
npx tsc --noEmit
npm run build
npm start
```

---

## Featured Projects — Verified Links

| # | Project | Live App | GitHub Repository |
|---|---------|----------|-------------------|
| 01 | Autonomous Agentic AI Operations Analyst | [Visit Live App](https://autonomous-ai-operations-analyst-1n.vercel.app/) | [GitHub](https://github.com/bhoomikahegde19/Autonomous-Agentic-Edge-AI-Operational-Analyst) |
| 02 | AI-Powered Observability & Log Analysis System | — | — |
| 03 | AI-Powered Engineering Search & Recommendation System | — | [GitHub](https://github.com/bhoomikahegde19/Part-Finder-Bot) |
| 04 | Explainable Vulnerability Detection Using ML | [Visit Live App](https://explainable-vulnerability-detection.streamlit.app/) | [GitHub](https://github.com/bhoomikahegde19/Explainable-Vulnerability-Detection) |
| 05 | AI-Powered Label Redesign System | — | — |
| 06 | Face Detection & Recognition System | — | — |
| 07 | Planova — Project Management System | [Visit Live App](https://planova-workspace.netlify.app/) | — |

---

## GitHub Repository

- **Repository**: [https://github.com/bhoomikahegde19/bhoomika-hegde-portfolio](https://github.com/bhoomikahegde19/bhoomika-hegde-portfolio)
- **Clone URL**: `https://github.com/bhoomikahegde19/bhoomika-hegde-portfolio.git`
- **Default Branch**: `main`

---

## Vercel Deployment Instructions

1. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
2. Import **`bhoomikahegde19/bhoomika-hegde-portfolio`**.
3. Keep the auto-detected settings:
   - **Framework Preset**: Next.js
   - **Branch**: `main`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next` (default)
4. *(Optional)* Add environment variable:
   - `NEXT_PUBLIC_SITE_URL` — set to your final deployed Vercel URL (e.g., `https://bhoomika-hegde-portfolio.vercel.app`) so canonical metadata, `sitemap.xml`, `robots.txt`, and JSON-LD point to your live domain. No secret keys are required.
5. Click **Deploy**.
