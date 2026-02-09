"use client";

import type { CvModel } from "@/lib/model/CvModel";
import { formatDateRange, CvFooter } from "./templateHelpers";

interface TemplateProps {
  cv: CvModel;
}

export default function TemplateBasic({ cv }: TemplateProps) {
  const vis = cv.sectionsVisibility;

  const contactItems = [
    cv.email,
    cv.phone,
    cv.location,
    cv.linkedIn,
    cv.website,
  ].filter(Boolean);

  return (
    <div className="cv-template font-sans text-[8.5pt] leading-[1.35] text-gray-800 p-6 max-w-[210mm] mx-auto bg-white min-h-[297mm] flex flex-col">
      {/* Header */}
      <header className="mb-3 border-l-4 border-gray-800 pl-4">
        <h1 className="text-[18pt] font-bold tracking-tight">{cv.name || "Your Name"}</h1>
        {cv.headline && (
          <p className="text-[9pt] text-gray-600 mt-0.5">{cv.headline}</p>
        )}
        {contactItems.length > 0 && (
          <p className="text-[7.5pt] text-gray-500 mt-1">
            {contactItems.join(" · ")}
          </p>
        )}
      </header>

      {/* Summary */}
      {vis.summary && cv.summary && (
        <section className="mb-2.5">
          <h2 className="text-[8pt] font-bold uppercase tracking-[0.12em] text-gray-700 border-b border-gray-300 pb-px mb-1.5">
            Summary
          </h2>
          <p className="text-[8.5pt] text-gray-700 whitespace-pre-line">{cv.summary}</p>
        </section>
      )}

      {/* Experience */}
      {vis.experience && cv.experience.length > 0 && (
        <section className="mb-2.5">
          <h2 className="text-[8pt] font-bold uppercase tracking-[0.12em] text-gray-700 border-b border-gray-300 pb-px mb-1.5">
            Experience
          </h2>
          {cv.experience.map((exp, i) => (
            <div key={i} className="mb-1.5 break-inside-avoid">
              <div className="flex justify-between items-baseline">
                <h3 className="font-bold text-[8.5pt]">{exp.title}</h3>
                {(exp.startDate || exp.endDate) && (
                  <span className="text-[7.5pt] text-gray-500 whitespace-nowrap ml-4">
                    {formatDateRange(exp.startDate, exp.endDate)}
                  </span>
                )}
              </div>
              <div className="flex justify-between text-[7.5pt] text-gray-500">
                <span>{exp.company}</span>
                {exp.location && <span>{exp.location}</span>}
              </div>
              {(exp.description || exp.bullets.length > 0) && (
                <ul className="list-disc list-outside ml-3 mt-0.5 text-[8.5pt] text-gray-700 space-y-0">
                  {exp.description && <li>{exp.description}</li>}
                  {exp.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {vis.education && cv.education.length > 0 && (
        <section className="mb-2.5">
          <h2 className="text-[8pt] font-bold uppercase tracking-[0.12em] text-gray-700 border-b border-gray-300 pb-px mb-1.5">
            Education
          </h2>
          {cv.education.map((edu, i) => (
            <div key={i} className="mb-1.5 break-inside-avoid">
              <div className="flex justify-between items-baseline">
                <h3 className="font-bold text-[8.5pt]">{edu.institution}</h3>
                {(edu.startDate || edu.endDate) && (
                  <span className="text-[7.5pt] text-gray-500 whitespace-nowrap ml-4">
                    {formatDateRange(edu.startDate, edu.endDate)}
                  </span>
                )}
              </div>
              {(edu.degree || edu.field) && (
                <p className="text-[7.5pt] text-gray-500">
                  {edu.degree}
                  {edu.field ? ` — ${edu.field}` : ""}
                </p>
              )}
              {edu.description && (
                <p className="text-[8.5pt] mt-0.5 text-gray-700">{edu.description}</p>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {vis.skills && cv.skills.length > 0 && (
        <section className="mb-2.5">
          <h2 className="text-[8pt] font-bold uppercase tracking-[0.12em] text-gray-700 border-b border-gray-300 pb-px mb-1.5">
            Skills
          </h2>
          <div className="flex flex-wrap gap-1">
            {cv.skills.map((skill, i) => (
              <span
                key={i}
                className="px-2 py-0.5 bg-gray-100 text-gray-700 text-[7.5pt] rounded-full border border-gray-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Languages */}
      {vis.languages && cv.languages.length > 0 && (
        <section className="mb-2.5">
          <h2 className="text-[8pt] font-bold uppercase tracking-[0.12em] text-gray-700 border-b border-gray-300 pb-px mb-1.5">
            Languages
          </h2>
          <div className="flex flex-wrap gap-1">
            {cv.languages.map((lang, i) => (
              <span
                key={i}
                className="px-2 py-0.5 bg-gray-100 text-gray-700 text-[7.5pt] rounded-full border border-gray-200"
              >
                {lang}
              </span>
            ))}
          </div>
        </section>
      )}

      <CvFooter name={cv.name || "Your Name"} />
    </div>
  );
}
