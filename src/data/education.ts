export interface EducationItem {
  id: string;
  index: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  scoreLabel: string;
  scoreValue: string;
  board?: string;
}

export const EDUCATION: EducationItem[] = [
  {
    id: "dsce",
    index: "01",
    institution: "Dayananda Sagar College of Engineering",
    degree: "Bachelor of Engineering in Artificial Intelligence & Machine Learning",
    period: "2023 – 2027",
    location: "Bengaluru, Karnataka",
    scoreLabel: "CGPA",
    scoreValue: "9.03",
  },
  {
    id: "jnanasudha",
    index: "02",
    institution: "Jnanasudha PU College, Karkala",
    degree: "PUC – PCMC",
    period: "2021 – 2023",
    location: "Karkala, Karnataka",
    board: "Karnataka State Board",
    scoreLabel: "Percentage",
    scoreValue: "95.8%",
  },
  {
    id: "st-michaels",
    index: "03",
    institution: "St Michael's Convent High School, Dandeli",
    degree: "SSLC – Class 10",
    period: "2019 – 2021",
    location: "Dandeli, Karnataka",
    board: "Karnataka State Board",
    scoreLabel: "Percentage",
    scoreValue: "97.3%",
  },
];
