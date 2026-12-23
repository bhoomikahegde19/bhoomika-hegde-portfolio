import type { Metadata } from "next";
import { Space_Grotesk, Manrope, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/data/profile";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://bhoomika-hegde.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Bhoomika Hegde | AI/ML Engineer & Developer",
  description:
    "Personal portfolio of Bhoomika Hegde — Artificial Intelligence & Machine Learning engineering student in Bengaluru building Agentic AI, semantic search, computer vision, and full-stack software systems.",
  keywords: [
    "Bhoomika Hegde",
    "AI/ML Engineer",
    "Agentic AI Developer",
    "Software Developer",
    "Dayananda Sagar College of Engineering",
    "Rockwell Automation",
    "Machine Learning Portfolio",
    "Bengaluru",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.github }],
  openGraph: {
    title: "Bhoomika Hegde | AI/ML Engineer & Developer",
    description:
      "Building intelligent systems at the intersection of artificial intelligence, software engineering and real-world innovation.",
    type: "website",
    locale: "en_IN",
    siteName: "Bhoomika Hegde Portfolio",
    images: [
      {
        url: "/images/profile.jpg",
        width: 1086,
        height: 1448,
        alt: "Bhoomika Hegde — AI/ML Engineer & Creative Technologist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhoomika Hegde | AI/ML Engineer & Developer",
    description:
      "Building intelligent systems at the intersection of artificial intelligence, software engineering and real-world innovation.",
    images: ["/images/profile.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  jobTitle: PROFILE.professionalTitle,
  url: SITE_URL,
  image: `${SITE_URL}/images/profile.jpg`,
  email: PROFILE.emailHref,
  telephone: PROFILE.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Dayananda Sagar College of Engineering",
  },
  sameAs: [PROFILE.github, PROFILE.linkedin, PROFILE.leetcode],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${cormorant.variable}`}
    >
      <body className="bg-[#F4F0E8] text-[#141414] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
