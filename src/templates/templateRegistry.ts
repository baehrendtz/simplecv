import { lazy, type ComponentType } from "react";
import type { CvModel } from "@/lib/model/CvModel";
import type { TemplateMeta } from "@/lib/fitting/types";

export interface TemplateEntry {
  name: string;
  component: React.LazyExoticComponent<ComponentType<{ cv: CvModel }>>;
  meta: TemplateMeta;
}

const professionalMeta: TemplateMeta = {
  id: "professional",
  name: "Professional",
  capabilities: {
    supportsPhoto: true,
    supportsSummary: true,
    supportsSkills: true,
    supportsLanguages: true,
    supportsCertifications: true,
    supportsSidebar: true,
  },
  policy: {
    pageTarget: 1,
    hardOnePage: true,
    overflowStrategy: "truncate",
    defaultVisibility: {
      summary: true,
      experience: true,
      education: true,
      skills: true,
      languages: true,
      certifications: true,
    },
    priorities: {
      experience: 5,
      education: 4,
      summary: 3,
      skills: 2,
      certifications: 1,
      languages: 1,
    },
    experienceItemPriority: "recentFirst",
    maxSummaryChars: 400,
    maxBulletChars: 200,
  },
};

const basicMeta: TemplateMeta = {
  id: "basic",
  name: "Basic",
  capabilities: {
    supportsPhoto: false,
    supportsSummary: true,
    supportsSkills: true,
    supportsLanguages: true,
    supportsCertifications: true,
    supportsSidebar: false,
  },
  policy: {
    pageTarget: 1,
    hardOnePage: true,
    overflowStrategy: "truncate",
    defaultVisibility: {
      summary: true,
      experience: true,
      education: true,
      skills: true,
      languages: true,
      certifications: true,
    },
    priorities: {
      experience: 5,
      education: 4,
      summary: 3,
      skills: 2,
      certifications: 1,
      languages: 1,
    },
    experienceItemPriority: "recentFirst",
    maxSummaryChars: 300,
    maxBulletChars: 150,
  },
};

export const templates: Record<string, TemplateEntry> = {
  basic: {
    name: "Basic",
    component: lazy(() => import("./TemplateBasic")),
    meta: basicMeta,
  },
  professional: {
    name: "Professional",
    component: lazy(() => import("./TemplateProfessional")),
    meta: professionalMeta,
  },
};

export function getTemplateMeta(templateId: string): TemplateMeta {
  return templates[templateId]?.meta ?? templates.basic.meta;
}
