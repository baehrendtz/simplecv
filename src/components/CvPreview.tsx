"use client";

import { Suspense } from "react";
import type { CvModel } from "@/lib/model/CvModel";
import { templates } from "@/templates/templateRegistry";

interface CvPreviewProps {
  cv: CvModel;
  templateId: string;
}

export function CvPreview({ cv, templateId }: CvPreviewProps) {
  const entry = templates[templateId] ?? templates.basic;
  const Template = entry.component;

  return (
    <div id="cv-preview" className="bg-white shadow-lg rounded-lg overflow-hidden">
      <Suspense
        fallback={
          <div className="p-8 text-center text-muted-foreground">
            Loading template...
          </div>
        }
      >
        <Template cv={cv} />
      </Suspense>
    </div>
  );
}
