"use client";

import type { CvModel } from "@/lib/model/CvModel";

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
    <div className="cv-template font-sans text-[11pt] leading-relaxed text-gray-900 p-8 max-w-[210mm] mx-auto bg-white">
      {/* Header */}
      <header className="mb-3 border-l-4 border-gray-800 pl-4">
        <h1 className="text-3xl font-bold tracking-tight">{cv.name || "Your Name"}</h1>
        {cv.headline && (
          <p className="text-base text-gray-600 mt-0.5">{cv.headline}</p>
        )}
        {contactItems.length > 0 && (
          <p className="text-sm text-gray-500 mt-2">
            {contactItems.join(" · ")}
          </p>
        )}
      </header>

      {/* Summary */}
      {vis.summary && cv.summary && (
        <section className="mb-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-700 border-b border-gray-200 pb-1 mb-2">
            Summary
          </h2>
          <p className="text-sm text-gray-700 whitespace-pre-line">{cv.summary}</p>
        </section>
      )}

      {/* Experience */}
      {vis.experience && cv.experience.length > 0 && (
        <section className="mb-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-700 border-b border-gray-200 pb-1 mb-2">
            Experience
          </h2>
          {cv.experience.map((exp, i) => (
            <div key={i} className="mb-3 break-inside-avoid">
              <div className="flex justify-between items-baseline">
                <h3 className="font-semibold text-sm">{exp.title}</h3>
                {(exp.startDate || exp.endDate) && (
                  <span className="text-xs text-gray-500 whitespace-nowrap ml-4">
                    {exp.startDate}
                    {exp.endDate ? ` – ${exp.endDate}` : ""}
                  </span>
                )}
              </div>
              <div className="flex justify-between text-xs text-gray-500">
                <span>{exp.company}</span>
                {exp.location && <span>{exp.location}</span>}
              </div>
              {(exp.description || exp.bullets.length > 0) && (
                <ul className="list-disc list-outside ml-4 mt-1 text-sm text-gray-700 space-y-0.5">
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
        <section className="mb-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-700 border-b border-gray-200 pb-1 mb-2">
            Education
          </h2>
          {cv.education.map((edu, i) => (
            <div key={i} className="mb-3 break-inside-avoid">
              <div className="flex justify-between items-baseline">
                <h3 className="font-semibold text-sm">{edu.institution}</h3>
                {(edu.startDate || edu.endDate) && (
                  <span className="text-xs text-gray-500 whitespace-nowrap ml-4">
                    {edu.startDate}
                    {edu.endDate ? ` – ${edu.endDate}` : ""}
                  </span>
                )}
              </div>
              {(edu.degree || edu.field) && (
                <p className="text-xs text-gray-500">
                  {edu.degree}
                  {edu.field ? ` — ${edu.field}` : ""}
                </p>
              )}
              {edu.description && (
                <p className="text-sm mt-1 text-gray-700">{edu.description}</p>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {vis.skills && cv.skills.length > 0 && (
        <section className="mb-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-700 border-b border-gray-200 pb-1 mb-2">
            Skills
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {cv.skills.map((skill, i) => (
              <span
                key={i}
                className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs rounded-md"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Languages */}
      {vis.languages && cv.languages.length > 0 && (
        <section className="mb-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-700 border-b border-gray-200 pb-1 mb-2">
            Languages
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {cv.languages.map((lang, i) => (
              <span
                key={i}
                className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs rounded-md"
              >
                {lang}
              </span>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
