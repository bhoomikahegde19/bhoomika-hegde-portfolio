export interface CertificateItem {
  id: string;
  index: string;
  title: string;
  issuer: string;
  date: string;
  type: string;
  category: string;
  pdfPath: string;
  downloadName: string;
  previewPath: string;
  featured?: boolean;
  verifyUrl?: string;
  verifyLabel?: string;
  note?: string;
  verificationPortalNote?: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "microsoft-azure-cv",
    index: "01",
    title: "Build a Computer Vision App with Azure Cognitive Services",
    issuer: "Microsoft, offered through Coursera",
    date: "April 26, 2026",
    type: "Guided Project Certificate",
    category: "AI, Computer Vision and Cloud AI",
    pdfPath: "/certificates/pdfs/microsoft-azure-cognitive-services.pdf",
    downloadName: "Microsoft - Azure services.pdf",
    previewPath: "/certificates/previews/microsoft-azure-cognitive-services.png",
    featured: true,
    verifyUrl: "https://coursera.org/verify/JLN7VM9PJ1PA",
    verifyLabel: "Verify on Coursera",
  },
  {
    id: "infosys-big-data",
    index: "02",
    title: "Mastering Big Data Analytics with PySpark",
    issuer: "Infosys Springboard",
    date: "April 18, 2026",
    type: "Course Completion Certificate",
    category: "Big Data and Data Engineering",
    pdfPath: "/certificates/pdfs/infosys-big-data-pyspark.pdf",
    downloadName: "Infosys - Big Data.pdf",
    previewPath: "/certificates/previews/infosys-big-data-pyspark.png",
    verificationPortalNote:
      "Scan the original QR code on the certificate preview to verify via Infosys Springboard (verify.onwingspan.com).",
  },
  {
    id: "swipegen-azure",
    index: "03",
    title: "Empower with Azure: Cloud, AI and Serverless Bootcamp",
    issuer: "SwipeGen",
    date: "September 27, 2025",
    type: "Three-Day Hands-on Workshop Completion Certificate",
    category: "Cloud, AI and Serverless Technologies",
    pdfPath: "/certificates/pdfs/swipegen-azure-bootcamp.pdf",
    downloadName: "SwipeGen.pdf",
    previewPath: "/certificates/previews/swipegen-azure-bootcamp.png",
  },
  {
    id: "infosys-sc900",
    index: "04",
    title: "SC-900: Microsoft Security, Compliance, and Identity Fundamentals",
    issuer: "Infosys Springboard",
    date: "October 14, 2026",
    type: "Course Completion Certificate",
    category: "Security and Compliance",
    pdfPath: "/certificates/pdfs/infosys-sc-900-security.pdf",
    downloadName: "SC-900 Microsoft Security, Compliance, and Identity Fundamentals.pdf",
    previewPath: "/certificates/previews/infosys-sc-900-security.png",
    note: "Course completion certificate issued by Infosys Springboard — not an official Microsoft SC-900 examination certification.",
    verificationPortalNote:
      "Scan the original QR code on the certificate preview to verify via Infosys Springboard (verify.onwingspan.com).",
  },
  {
    id: "infosys-cloud",
    index: "05",
    title: "Introduction to Cloud Computing",
    issuer: "Infosys Springboard",
    date: "April 18, 2026",
    type: "Course Completion Certificate",
    category: "Cloud Computing",
    pdfPath: "/certificates/pdfs/infosys-cloud-computing.pdf",
    downloadName: "Infosys - Cloud Computing.pdf",
    previewPath: "/certificates/previews/infosys-cloud-computing.png",
    verificationPortalNote:
      "Scan the original QR code on the certificate preview to verify via Infosys Springboard (verify.onwingspan.com).",
  },
  {
    id: "infosys-spring-security",
    index: "06",
    title: "Spring Security",
    issuer: "Infosys Springboard",
    date: "October 14, 2026",
    type: "Course Completion Certificate",
    category: "Backend Development and Application Security",
    pdfPath: "/certificates/pdfs/infosys-spring-security.pdf",
    downloadName: "Spring Security.pdf",
    previewPath: "/certificates/previews/infosys-spring-security.png",
    verificationPortalNote:
      "Scan the original QR code on the certificate preview to verify via Infosys Springboard (verify.onwingspan.com).",
  },
];
