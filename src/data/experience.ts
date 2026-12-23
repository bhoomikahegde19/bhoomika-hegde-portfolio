export interface ExperienceItem {
  id: string;
  index: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  technologies: string[];
  highlights: string[];
  accent: string;
  note?: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "rockwell-automation",
    index: "01",
    company: "Rockwell Automation",
    role: "AI/ML Intern",
    period: "July 2026 – October 2026",
    location: "Bengaluru, India",
    summary:
      "Developed AI-powered engineering automation solutions for manufacturing applications, bridging semantic retrieval, computer vision, and production REST APIs.",
    technologies: [
      "Python",
      "FastAPI",
      "NLP",
      "Hugging Face",
      "Sentence Transformers",
      "FAISS",
      "Qdrant",
      "PostgreSQL",
    ],
    highlights: [
      "AI-powered engineering automation solutions for manufacturing applications",
      "Intelligent engineering component retrieval and recommendation",
      "Semantic search and embedding models using NLP & vector databases",
      "Hybrid search pipelines combining cosine similarity, metadata filtering, and numerical attribute matching",
      "Engineering document extraction using computer vision, OCR, and label reconstruction",
      "Data preprocessing, feature engineering, model evaluation, and performance benchmarking",
      "Production-ready REST API development using FastAPI",
    ],
    accent: "#702D3D",
    note: "Internal manufacturing work is described at a high level to respect proprietary and confidential information.",
  },
  {
    id: "innoknowvex",
    index: "02",
    company: "InnoKnowvex",
    role: "Web Development Trainee",
    period: "August 2025 – October 2025",
    location: "Remote / India",
    summary:
      "Completed an intensive frontend engineering training program centered on responsive design, interactive React interfaces, and collaborative version control.",
    technologies: ["HTML", "CSS", "JavaScript", "React.js", "Git"],
    highlights: [
      "Modern frontend development fundamentals and semantic web architecture",
      "Responsive UI design adapted seamlessly across screen sizes",
      "Interactive web interfaces built with component-based React architecture",
      "Applied UI/UX best practices across project-based assignments",
      "Git-based version control and collaborative development workflows",
    ],
    accent: "#B79A70",
  },
];
