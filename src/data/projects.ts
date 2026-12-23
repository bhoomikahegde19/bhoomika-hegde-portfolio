export interface ProjectItem {
  id: string;
  title: string;
  shortDescription: string;
  category: string;
  technologies: string[];
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
  primaryUrl?: string;
  primaryType: "live" | "github" | "none";
  image: string;
  imageAlt: string;
  metricBadge?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "autonomous-ops-analyst",
    title: "Autonomous Agentic AI Operations Analyst",
    shortDescription:
      "An intelligent IT operations platform combining automated log analysis, anomaly detection, incident severity prediction, and LLM-powered root-cause insights through a FastAPI backend and React dashboard.",
    category: "Agentic AI",
    technologies: ["Python", "Pandas", "Scikit-learn", "FastAPI", "React.js"],
    features: [
      "Automated log anomaly detection using TF-IDF and Isolation Forest",
      "Incident severity classification (SAFE, WARNING, CRITICAL)",
      "AI-generated incident explanations and real-time monitoring dashboard",
    ],
    liveUrl: "https://autonomous-ai-operations-analyst-1n.vercel.app/",
    githubUrl:
      "https://github.com/bhoomikahegde19/Autonomous-Agentic-Edge-AI-Operational-Analyst",
    primaryUrl: "https://autonomous-ai-operations-analyst-1n.vercel.app/",
    primaryType: "live",
    image: "/images/projects/project-01-ops-analyst.jpg",
    imageAlt:
      "Conceptual visual of an AI operations dashboard showing system health metrics, anomaly detection chart, log analysis stream, and incident summary",
  },
  {
    id: "observability-log-analysis",
    title: "AI-Powered Observability & Log Analysis System",
    shortDescription:
      "An AI-powered observability system using modular AI agents, processing pipelines, and LLM APIs to automate log analysis, investigate incidents, and generate actionable insights.",
    category: "Observability & NLP",
    technologies: ["Python", "LLM APIs", "Agentic AI", "Prompt Engineering", "NLP"],
    features: [
      "Modular AI agent pipelines for log ingestion and triage",
      "Automated incident investigation and root-cause summarization",
      "Structured telemetry preprocessing with prompt engineering",
    ],
    primaryType: "none",
    image: "/images/projects/project-02-observability.jpg",
    imageAlt:
      "Conceptual visual of an observability system showing telemetry waveforms, infrastructure topology, log streams, and AI root-cause investigation",
  },
  {
    id: "engineering-search",
    title: "AI-Powered Engineering Search & Recommendation System",
    shortDescription:
      "A hybrid search and recommendation system using semantic embeddings, FAISS, cosine similarity, and metadata filtering to retrieve exact and similar engineering components.",
    category: "Semantic Search",
    technologies: [
      "Python",
      "FastAPI",
      "Sentence Transformers",
      "FAISS",
      "Qdrant",
    ],
    features: [
      "Hybrid exact part matching combined with FAISS semantic retrieval",
      "Specification normalization and weighted component ranking",
      "Natural-language, document, and voice-based part discovery",
    ],
    githubUrl: "https://github.com/bhoomikahegde19/Part-Finder-Bot",
    primaryUrl: "https://github.com/bhoomikahegde19/Part-Finder-Bot",
    primaryType: "github",
    image: "/images/projects/project-03-engineering-search.jpg",
    imageAlt:
      "Conceptual visual of an engineering search workspace showing mechanical component matching, semantic similarity scores, and specification comparison",
  },
  {
    id: "explainable-vuln-detection",
    title: "Explainable Vulnerability Detection Using ML",
    shortDescription:
      "An explainable machine learning system for detecting security vulnerabilities in C/C++ source code using Logistic Regression, TF-IDF, and SHAP — achieving 90.46% recall on the test dataset.",
    category: "Explainable AI & Security",
    technologies: [
      "Python",
      "Scikit-learn",
      "Logistic Regression",
      "TF-IDF",
      "SHAP",
      "Streamlit",
    ],
    features: [
      "90.46% test recall tuned for catching vulnerable C/C++ functions",
      "SHAP token-level feature importance highlighting risky vs. safe code",
      "Safe offline text-only analysis inside a multi-page Streamlit dashboard",
    ],
    liveUrl: "https://explainable-vulnerability-detection.streamlit.app/",
    githubUrl:
      "https://github.com/bhoomikahegde19/Explainable-Vulnerability-Detection",
    primaryUrl: "https://explainable-vulnerability-detection.streamlit.app/",
    primaryType: "live",
    metricBadge: "90.46% Recall",
    image: "/images/projects/project-04-vuln-detection.jpg",
    imageAlt:
      "Conceptual visual of explainable C/C++ vulnerability detection featuring code highlights, SHAP feature attribution chart, and model risk evaluation",
  },
  {
    id: "label-redesign-system",
    title: "AI-Powered Label Redesign System",
    shortDescription:
      "An AI-powered workflow for extracting, redesigning, and generating print-ready labels from damaged industrial label images using OCR and computer vision.",
    category: "Computer Vision & OCR",
    technologies: ["Python", "OCR", "Computer Vision", "FastAPI", "React.js"],
    features: [
      "OCR text extraction and preprocessing for damaged label images",
      "Automated layout reconstruction into clean print-ready designs",
      "End-to-end FastAPI backend paired with a React interface",
    ],
    primaryType: "none",
    image: "/images/projects/project-05-label-redesign.jpg",
    imageAlt:
      "Conceptual before-and-after visual showing a damaged industrial label with OCR bounding boxes reconstructed into a clean print-ready label",
  },
  {
    id: "face-detection-recognition",
    title: "Face Detection & Recognition System",
    shortDescription:
      "A real-time facial detection and recognition system built using facial feature extraction and vector similarity matching.",
    category: "Computer Vision",
    technologies: ["Python", "OpenCV", "face_recognition", "NumPy"],
    features: [
      "Real-time face localization with bounding-box detection",
      "Facial landmark alignment and feature embedding extraction",
      "Fast similarity matching using NumPy distance computation",
    ],
    primaryType: "none",
    image: "/images/projects/project-06-face-recognition.jpg",
    imageAlt:
      "Conceptual visual showing a synthetic stylized avatar inside a face detection bounding box with facial landmarks and feature similarity pipeline",
  },
  {
    id: "planova-pm",
    title: "Planova — Project Management System",
    shortDescription:
      "A full-stack MERN project management platform featuring secure JWT authentication and role-based dashboards.",
    category: "Full-Stack Web",
    technologies: [
      "React.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
    ],
    features: [
      "Secure JWT authentication and protected REST API routes",
      "Role-based dashboards for team collaboration and oversight",
      "Task boards, progress tracking, and MongoDB persistence",
    ],
    liveUrl: "https://planova-workspace.netlify.app/",
    primaryUrl: "https://planova-workspace.netlify.app/",
    primaryType: "live",
    image: "/images/projects/project-07-planova.jpg",
    imageAlt:
      "Conceptual visual of the Planova project management workspace featuring Kanban board columns, task cards, progress ring, and project timeline",
  },
];
