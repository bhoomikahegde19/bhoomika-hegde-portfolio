export type SkillIconKey =
  | "code"
  | "brain"
  | "sparkles"
  | "layers"
  | "globe"
  | "database"
  | "wrench"
  | "cpu";

export interface SkillCategory {
  id: string;
  title: string;
  icon: SkillIconKey;
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    icon: "code",
    skills: ["Python", "C++", "C", "JavaScript", "SQL"],
  },
  {
    id: "ai-ml",
    title: "Artificial Intelligence & Machine Learning",
    icon: "brain",
    skills: [
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "SciPy",
      "Computer Vision",
      "Deep Learning",
      "Feature Engineering",
      "Data Preprocessing",
      "Classification",
      "Regression",
      "Clustering",
      "Ensemble Learning",
      "Anomaly Detection",
      "Recommendation Systems",
      "Explainable AI",
      "SHAP",
      "Model Training",
      "Model Evaluation",
      "Model Validation",
      "Cross-Validation",
      "Hyperparameter Tuning",
      "Machine Learning Pipelines",
      "Model Deployment",
      "Performance Benchmarking",
    ],
  },
  {
    id: "gen-ai-nlp",
    title: "Generative AI & NLP",
    icon: "sparkles",
    skills: [
      "Large Language Models",
      "LLM API Integration",
      "OpenAI API",
      "Gemini API",
      "Prompt Engineering",
      "Agentic AI",
      "Retrieval-Augmented Generation",
      "LangChain",
      "LangGraph",
      "NLP",
      "Transformers",
      "BERT",
      "Embedding Models",
      "Semantic Search",
      "TF-IDF",
    ],
  },
  {
    id: "frameworks-libs",
    title: "Frameworks & Libraries",
    icon: "layers",
    skills: [
      "TensorFlow",
      "Keras",
      "PyTorch",
      "Hugging Face Transformers",
      "Sentence Transformers",
      "NLTK",
      "spaCy",
      "OpenCV",
    ],
  },
  {
    id: "web-apis",
    title: "Web Development & APIs",
    icon: "globe",
    skills: [
      "FastAPI",
      "Flask",
      "React.js",
      "Node.js",
      "Express.js",
      "Streamlit",
      "REST APIs",
      "API Integration",
    ],
  },
  {
    id: "databases-vector",
    title: "Databases & Vector Search",
    icon: "database",
    skills: [
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "SQLite",
      "FAISS",
      "Qdrant",
      "Hybrid Retrieval",
      "Vector Similarity Search",
    ],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    icon: "wrench",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Jupyter Notebook",
      "Google Colab",
      "Docker",
      "Postman",
      "Linux",
    ],
  },
  {
    id: "cs-core",
    title: "Core Computer Science",
    icon: "cpu",
    skills: [
      "Data Structures and Algorithms",
      "Object-Oriented Programming",
      "Operating Systems",
      "DBMS",
      "Computer Networks",
      "Software Testing",
      "Data Visualization",
      "Statistical Analysis",
      "Exploratory Data Analysis",
    ],
  },
];
