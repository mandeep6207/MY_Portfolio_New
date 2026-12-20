export type CertificationCategory = "AI & ML" | "Data Science" | "Programming" | "Hackathons";

export type Certification = {
  id: string;
  name: string;
  issuer: string;
  category: CertificationCategory;
  asset: string | null;
  credentialUrl?: string;
  description?: string;
  skills?: string[];
  date?: string;
};

export const certifications: Certification[] = [
  { id: "google-data-analytics", name: "Google Data Analytics", issuer: "Google", category: "Data Science", asset: null },
  { id: "ibm-data-science", name: "IBM Data Science", issuer: "IBM", category: "Data Science", asset: null },
  { id: "google-generative-ai", name: "Generative AI Fundamentals", issuer: "Google", category: "AI & ML", asset: null },
  { id: "coursera-python", name: "Python for Data Science, AI & Development", issuer: "Coursera", category: "Programming", asset: null },
];

export const certificationCategories: CertificationCategory[] = [
  "AI & ML",
  "Data Science",
  "Programming",
  "Hackathons",
];
