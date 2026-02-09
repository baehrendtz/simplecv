"use client";

import { useEffect, useState } from "react";
import { type CvModel, createEmptyCvModel } from "@/lib/model/CvModel";
import { loadCvForPrint } from "@/lib/export/printHelpers";
import { CvPreview } from "@/components/CvPreview";

export default function PrintPage() {
  const [cv, setCv] = useState<CvModel | null>(null);

  useEffect(() => {
    const data = loadCvForPrint();
    if (data) {
      setCv(data);
      // Give the template time to render, then trigger print
      setTimeout(() => {
        window.print();
      }, 500);
    } else {
      setCv(createEmptyCvModel());
    }
  }, []);

  if (!cv) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Loading...</p>
      </div>
    );
  }

  return <CvPreview cv={cv} templateId="basic" />;
}
