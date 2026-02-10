"use client";

import type { CvModel } from "@/lib/model/CvModel";
import { formatDateRange, getContactItems, CvFooter } from "./templateHelpers";

interface TemplateProps {
  cv: CvModel;
}

export default function TemplateProfessional({ cv }: TemplateProps) {
  const vis = cv.sectionsVisibility;
  const contactItems = getContactItems(cv);

  return (
    <div className="cv-template cv-template-professional font-sans text-[8pt] leading-[1.25] text-gray-900 max-w-[210mm] mx-auto bg-white min-h-[297mm] flex flex-col">
      {/* Dark header with subtle gradient */}
      <header className="text-white px-6 py-3.5" style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)" }}>
        <div className="flex items-start gap-4">
          {cv.photo && (
            <img
              src={cv.photo}
              alt=""
              className="h-[72px] w-[72px] rounded-full object-cover border-2 border-white/20 shrink-0"
            />
          )}
          <div className="min-w-0">
            <h1 className="text-[18pt] font-bold tracking-tight leading-tight">
              {cv.name ? cv.name.toUpperCase() : "YOUR NAME"}
            </h1>
            {cv.headline && (
              <p className="text-[9pt] font-light tracking-wide text-gray-300 mt-0.5">{cv.headline}</p>
            )}
            {vis.summary && cv.summary && (
              <p className="text-[7.5pt] text-gray-400 mt-1.5 leading-[1.45] whitespace-pre-line">
                {cv.summary}
              </p>
            )}
          </div>
        </div>
      </header>

      {/* Two-column body with full-height sidebar background */}
      <div className="flex flex-1 relative">
        {/* Sidebar background — absolute div for html2canvas compatibility */}
        <div className="absolute left-0 top-0 bottom-0 w-[27%] bg-gray-100" />

        {/* Sidebar */}
        <aside className="w-[27%] shrink-0 relative px-3.5 py-3 space-y-3">
          {/* Contact */}
          {contactItems.length > 0 && (
            <div>
              <h2 className="text-[8pt] font-bold uppercase tracking-[0.15em] text-gray-700 border-b border-gray-300 pb-px mb-1">
                Contact
              </h2>
              <ul className="space-y-1 text-[7pt] text-gray-700">
                {contactItems.map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="shrink-0 text-gray-400">
                      {item.icon}
                    </span>
                    <span className="break-all">{item.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Skills */}
          {vis.skills && cv.skills.length > 0 && (
            <div>
              <h2 className="text-[8pt] font-bold uppercase tracking-[0.15em] text-gray-700 border-b border-gray-300 pb-px mb-1">
                Skills
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {cv.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-1.5 py-px bg-gray-200 border border-gray-300 text-gray-700 text-[6.5pt] rounded-full font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Languages */}
          {vis.languages && cv.languages.length > 0 && (
            <div>
              <h2 className="text-[8pt] font-bold uppercase tracking-[0.15em] text-gray-700 border-b border-gray-300 pb-px mb-1">
                Languages
              </h2>
              <ul className="space-y-0.5 text-[7.5pt] text-gray-700">
                {cv.languages.map((lang, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-gray-500 shrink-0" />
                    {lang}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Extras */}
          {vis.extras && cv.extras?.length > 0 && (
            <div>
              <h2 className="text-[8pt] font-bold uppercase tracking-[0.15em] text-gray-700 border-b border-gray-300 pb-px mb-1">
                Extras
              </h2>
              {cv.extras.map((group, i) => (
                <div key={i} className="mb-1.5">
                  <h3 className="text-[7pt] font-semibold text-gray-600 mb-0.5 capitalize">
                    {group.category.replace(/-/g, " ")}
                  </h3>
                  <ul className="space-y-0.5 text-[7.5pt] text-gray-700">
                    {group.items.map((item, j) => (
                      <li key={j} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-gray-500 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </aside>

        {/* Main content */}
        <main className="flex-1 px-4 py-3 space-y-2 min-w-0">
          {/* Experience */}
          {vis.experience && cv.experience.length > 0 && (
            <section>
              <h2 className="text-[8pt] font-bold uppercase tracking-[0.12em] text-gray-700 border-b border-gray-200 pb-px mb-1.5">
                Professional Experience
              </h2>
              {cv.experience.map((exp, i) => (
                  <div key={i} className="mb-1.5 break-inside-avoid">
                    <div className="flex justify-between items-baseline">
                      <h3 className="font-bold text-[8.5pt] text-gray-900">{exp.company}</h3>
                      {(exp.startDate || exp.endDate) && (
                        <span className="text-[7pt] text-gray-500 whitespace-nowrap ml-4 tabular-nums">
                          {formatDateRange(exp.startDate, exp.endDate)}
                        </span>
                      )}
                    </div>
                    <p className="text-[8pt] font-medium text-gray-700">{exp.title}</p>
                    {exp.location && (
                      <p className="text-[7pt] italic text-gray-400">{exp.location}</p>
                    )}
                    {exp.description && (
                      <p className="text-[7.5pt] leading-[1.4] text-gray-700 mt-0.5 whitespace-pre-line">
                        {exp.description}
                      </p>
                    )}
                    {exp.bullets && exp.bullets.length > 0 && exp.bullets.some(b => b.trim()) && (
                      <ul className="list-disc list-outside ml-3.5 mt-0.5 space-y-0">
                        {exp.bullets.filter(b => b.trim()).map((bullet, j) => (
                          <li key={j} className="text-[7.5pt] text-gray-700">{bullet}</li>
                        ))}
                      </ul>
                    )}
                  </div>
              ))}
            </section>
          )}

          {/* Education */}
          {vis.education && cv.education.length > 0 && (
            <section>
              <h2 className="text-[8pt] font-bold uppercase tracking-[0.12em] text-gray-700 border-b border-gray-200 pb-px mb-1.5">
                Education
              </h2>
              {cv.education.map((edu, i) => (
                <div key={i} className="mb-1.5 break-inside-avoid">
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-[8.5pt] text-gray-900">{edu.institution}</h3>
                    {(edu.startDate || edu.endDate) && (
                      <span className="text-[7pt] text-gray-500 whitespace-nowrap ml-4 tabular-nums">
                        {formatDateRange(edu.startDate, edu.endDate)}
                      </span>
                    )}
                  </div>
                  {(edu.degree || edu.field) && (
                    <p className="text-[7.5pt] text-gray-600">
                      {edu.degree}
                      {edu.field ? ` — ${edu.field}` : ""}
                    </p>
                  )}
                  {edu.description && (
                    <p className="text-[7.5pt] leading-[1.4] mt-0.5 text-gray-700">
                      {edu.description}
                    </p>
                  )}
                </div>
              ))}
            </section>
          )}
        </main>
      </div>

      <CvFooter
        name={cv.name ? cv.name.toUpperCase() : "YOUR NAME"}
        className="px-5"
        accentBar
        accentColor="bg-gray-900"
        rightText="References available upon request"
      />
    </div>
  );
}
