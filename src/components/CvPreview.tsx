"use client";

import { Suspense, useRef, useState, useEffect } from "react";
import type { RenderModel } from "@/lib/fitting/types";
import { templates } from "@/templates/templateRegistry";

/** Full-width of an A4 page in px at 96 dpi */
const A4_WIDTH = 794;
/** Full-height of an A4 page in px at 96 dpi */
const A4_HEIGHT = 1123;

interface CvPreviewProps {
  renderModel: RenderModel;
  templateId: string;
}

export function CvPreview({ renderModel, templateId }: CvPreviewProps) {
  const entry = templates[templateId] ?? templates.basic;
  const Template = entry.component;

  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const width = el.clientWidth;
      setScale(Math.min(1, width / A4_WIDTH));
    };

    updateScale();

    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="overflow-hidden"
      style={{ height: A4_HEIGHT * scale + 4 }}
    >
      {/* Light-scope wrapper: CV preview is always rendered with light theme */}
      <div className="cv-preview-light">
        <div
          id="cv-preview"
          className="bg-white shadow-xl border border-gray-200 overflow-hidden rounded-sm"
          style={{
            width: A4_WIDTH,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >
          <Suspense
            fallback={
              <div className="p-8 text-center text-gray-500">
                Loading template...
              </div>
            }
          >
            <Template cv={renderModel} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
