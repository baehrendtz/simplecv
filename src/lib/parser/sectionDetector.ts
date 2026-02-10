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
  "licenses & certifications": "certifications",
  "licenses and certifications": "certifications",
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
  "licenser och certifieringar": "certifications",
  "licenser & certifieringar": "certifications",
};

export function detectSection(text: string): SectionType {
  const normalized = text.trim().toLowerCase();

  // 1. Exact match
  const exact = SECTION_MAP[normalized];
  if (exact) return exact;

  // 2. Keyword fallback for compound/variant section headers
  if (normalized.length < 40) {
    if (/certif/.test(normalized)) return "certifications";
  }

  return "unknown";
}
