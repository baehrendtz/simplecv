export type SectionType =
  | "summary"
  | "experience"
  | "education"
  | "skills"
  | "languages"
  | "contact"
  | "certifications"
  | "unknown";

const SECTION_MAP: Record<string, SectionType> = {
  // English
  summary: "summary",
  about: "summary",
  "about me": "summary",
  profile: "summary",
  experience: "experience",
  "work experience": "experience",
  employment: "experience",
  education: "education",
  skills: "skills",
  "top skills": "skills",
  competencies: "skills",
  languages: "languages",
  contact: "contact",
  certifications: "certifications",
  certificates: "certifications",
  // Swedish
  sammanfattning: "summary",
  om: "summary",
  "om mig": "summary",
  profil: "summary",
  erfarenhet: "experience",
  arbetslivserfarenhet: "experience",
  anställning: "experience",
  utbildning: "education",
  kunskaper: "skills",
  kompetenser: "skills",
  "främsta kompetenser": "skills",
  färdigheter: "skills",
  språk: "languages",
  kontakta: "contact",
  kontakt: "contact",
  certifieringar: "certifications",
};

export function detectSection(text: string): SectionType {
  const normalized = text.trim().toLowerCase();
  return SECTION_MAP[normalized] ?? "unknown";
}
