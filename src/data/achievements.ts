export interface AchievementItem {
  id: string;
  index: string;
  title: string;
  role: string;
  category: string;
  description: string;
  highlights: string[];
  motif: "stage" | "hackathon" | "rhythm" | "service";
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "lumina",
    index: "01",
    title: "Lumina Cultural Fest",
    role: "Host & Coordinator",
    category: "Leadership & Communication",
    description:
      "Hosted and coordinated departmental cultural events, demonstrating communication, public speaking and event coordination.",
    highlights: ["Public Speaking", "Stage Hosting", "Event Coordination"],
    motif: "stage",
  },
  {
    id: "aventus",
    index: "02",
    title: "Aventus National Hackathon",
    role: "Organizing Team — 2 Editions",
    category: "Community & Operations",
    description:
      "Contributed to two editions of a national hackathon through event planning, logistics and participant coordination.",
    highlights: ["2 Editions", "Logistics Planning", "Participant Coordination"],
    motif: "hackathon",
  },
  {
    id: "bharatanatyam",
    index: "03",
    title: "Bharatanatyam",
    role: "Junior Level Certification",
    category: "Classical Arts & Discipline",
    description:
      "Certified in classical Bharatanatyam with performance experience, demonstrating creativity and discipline.",
    highlights: ["Certified Training", "Stage Performance", "Artistic Discipline"],
    motif: "rhythm",
  },
  {
    id: "ssse",
    index: "04",
    title: "Diploma in Sri Sathya Sai Education",
    role: "Nine-Year Programme",
    category: "Values & Service",
    description:
      "Completed a nine-year programme focused on leadership, values and community service.",
    highlights: ["9-Year Curriculum", "Value-Based Leadership", "Community Service"],
    motif: "service",
  },
];
