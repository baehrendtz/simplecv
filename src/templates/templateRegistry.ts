import { lazy, type ComponentType } from "react";
import type { CvModel } from "@/lib/model/CvModel";

export interface TemplateEntry {
  name: string;
  component: React.LazyExoticComponent<ComponentType<{ cv: CvModel }>>;
}

export const templates: Record<string, TemplateEntry> = {
  basic: {
    name: "Basic",
    component: lazy(() => import("./TemplateBasic")),
  },
};
