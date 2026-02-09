"use client";

import { useState, useCallback, useEffect, useRef, useMemo } from "react";
import { useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { type CvModel, createEmptyCvModel } from "@/lib/model/CvModel";
import { type DisplaySettings, defaultDisplaySettings, computeTrimInfo } from "@/lib/model/DisplaySettings";
import type { LayoutMetrics } from "@/lib/fitting/types";
import { buildRenderModel, fitToTemplate } from "@/lib/fitting";
import { getTemplateMeta } from "@/templates/templateRegistry";
import type { PdfPage } from "@/lib/pdf/extractText";
import { PdfUploader } from "@/components/PdfUploader";
import { DebugPanel } from "@/components/DebugPanel";
import { CvPreview } from "@/components/CvPreview";
import { MeasureView } from "@/components/MeasureView";
import { CvEditor } from "@/components/editor/CvEditor";
import { TemplateSwitcher } from "@/components/TemplateSwitcher";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Button } from "@/components/ui/button";
import { downloadPdf, saveSession, loadSession, clearSession } from "@/lib/export/printHelpers";
import { FileDown, Printer, ArrowLeft, AlertTriangle } from "lucide-react";

type AppMode = "upload" | "edit";

const MAX_FIT_ITERATIONS = 20;

export default function MainPage() {
  const t = useTranslations();
  const { locale } = useParams<{ locale: string }>();

  const [mode, setMode] = useState<AppMode>("upload");
  const [cv, setCv] = useState<CvModel>(createEmptyCvModel);
  const [rawPages, setRawPages] = useState<PdfPage[] | null>(null);
  const [processing, setProcessing] = useState(false);
  const [templateId, setTemplateId] = useState("basic");
  const [displaySettings, setDisplaySettings] = useState<DisplaySettings>(defaultDisplaySettings);
  const [showDebug, setShowDebug] = useState(false);
  const [metrics, setMetrics] = useState<LayoutMetrics | null>(null);
  const [isFitting, setIsFitting] = useState(false);
  const fittingIterRef = useRef(0);

  // Refs for stable access inside the fitting effect
  const cvRef = useRef(cv);
  cvRef.current = cv;
  const settingsRef = useRef(displaySettings);
  settingsRef.current = displaySettings;

  const templateMeta = useMemo(() => getTemplateMeta(templateId), [templateId]);
  const renderModel = useMemo(
    () => buildRenderModel(cv, templateMeta, displaySettings),
    [cv, templateMeta, displaySettings],
  );

  // Restore session on mount
  const didRestore = useRef(false);
  useEffect(() => {
    if (didRestore.current) return;
    didRestore.current = true;
    const session = loadSession();
    if (session && session.mode === "edit") {
      setCv(session.cv);
      setTemplateId(session.templateId);
      setDisplaySettings(session.displaySettings ?? defaultDisplaySettings);
      setMode("edit");
    }
  }, []);

  // Save session whenever edit state changes
  useEffect(() => {
    if (mode === "edit") {
      saveSession({ cv, mode, templateId, displaySettings });
    }
  }, [cv, mode, templateId, displaySettings]);

  const handleFileSelected = useCallback(async (file: File) => {
    setProcessing(true);
    try {
      const { extractText } = await import("@/lib/pdf/extractText");
      const pages = await extractText(file);
      setRawPages(pages);

      const { parseLinkedInPdf } = await import("@/lib/parser/linkedinParser");
      const parsed = parseLinkedInPdf(pages);
      setCv(parsed);
      setMode("edit");
    } catch (err) {
      console.error("Failed to process PDF:", err);
    } finally {
      setProcessing(false);
    }
  }, []);

  const handleStartFromScratch = useCallback(() => {
    setCv(createEmptyCvModel());
    setMode("edit");
  }, []);

  const [downloading, setDownloading] = useState(false);

  const handleDownloadPdf = useCallback(async () => {
    setDownloading(true);
    try {
      await downloadPdf(cv.name);
    } finally {
      setDownloading(false);
    }
  }, [cv.name]);

  const handleQuickPrint = useCallback(() => {
    window.print();
  }, []);

  // --- Auto-fit ---

  const handleAutoFit = useCallback(() => {
    if (!metrics || metrics.fits) return;
    fittingIterRef.current = 0;
    setIsFitting(true);

    // Apply first reduction immediately
    const result = fitToTemplate(cvRef.current, templateMeta, settingsRef.current, metrics);
    if (!result) {
      setIsFitting(false);
      return;
    }
    setDisplaySettings(result.displaySettings);
    if (Object.keys(result.visibilityOverrides).length > 0) {
      setCv((prev) => ({
        ...prev,
        sectionsVisibility: { ...prev.sectionsVisibility, ...result.visibilityOverrides },
      }));
    }
  }, [metrics, templateMeta]);

  // Fitting continuation: when metrics update while fitting, apply next reduction
  useEffect(() => {
    if (!isFitting || !metrics) return;

    if (metrics.fits) {
      setIsFitting(false);
      return;
    }

    fittingIterRef.current += 1;
    if (fittingIterRef.current >= MAX_FIT_ITERATIONS) {
      setIsFitting(false);
      return;
    }

    const result = fitToTemplate(cvRef.current, templateMeta, settingsRef.current, metrics);
    if (!result) {
      setIsFitting(false);
      return;
    }

    setDisplaySettings(result.displaySettings);
    if (Object.keys(result.visibilityOverrides).length > 0) {
      setCv((prev) => ({
        ...prev,
        sectionsVisibility: { ...prev.sectionsVisibility, ...result.visibilityOverrides },
      }));
    }
  }, [metrics, isFitting, templateMeta]);

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Top Bar */}
      <header className="print:hidden border-b bg-background sticky top-0 z-10">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-bold">{t("app.title")}</h1>
            {mode === "edit" && (
              <TemplateSwitcher
                activeId={templateId}
                onSelect={setTemplateId}
                label={t("template.title")}
              />
            )}
          </div>
          <div className="flex items-center gap-2">
            {mode === "edit" && (
              <>
                <Button variant="outline" size="sm" onClick={handleQuickPrint}>
                  <Printer className="h-4 w-4 mr-1" />
                  {t("actions.quickPrint")}
                </Button>
                <Button size="sm" onClick={handleDownloadPdf} disabled={downloading}>
                  <FileDown className="h-4 w-4 mr-1" />
                  {downloading ? t("actions.generating") : t("actions.downloadPdf")}
                </Button>
              </>
            )}
            <LanguageSwitcher locale={locale} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {mode === "upload" ? (
          <div className="flex flex-col items-center pt-16">
            <h2 className="text-2xl font-bold mb-2">{t("app.subtitle")}</h2>
            <p className="text-muted-foreground mb-8">
              {t("upload.description")}
            </p>
            <PdfUploader
              onFileSelected={handleFileSelected}
              processing={processing}
              uploadLabel={t("upload.title")}
              dropzoneLabel={t("upload.dropzone")}
              processingLabel={t("upload.processing")}
              startFromScratchLabel={t("upload.startFromScratch")}
              onStartFromScratch={handleStartFromScratch}
            />
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 mb-4 print:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => { clearSession(); setMode("upload"); }}
              >
                <ArrowLeft className="h-4 w-4 mr-1" />
                {t("actions.backToUpload")}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowDebug(!showDebug)}
              >
                {showDebug ? "Hide Debug" : "Show Debug"}
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Editor */}
              <div className="print:hidden">
                <CvEditor
                  defaultValues={cv}
                  onUpdate={setCv}
                  displaySettings={displaySettings}
                  onDisplaySettingsChange={setDisplaySettings}
                  metrics={metrics}
                  isFitting={isFitting}
                  onAutoFit={handleAutoFit}
                  labels={{
                    tabs: {
                      basics: t("editor.tabs.basics"),
                      summary: t("editor.tabs.summary"),
                      experience: t("editor.tabs.experience"),
                      education: t("editor.tabs.education"),
                      skills: t("editor.tabs.skills"),
                      languages: t("editor.tabs.languages"),
                      visibility: t("editor.tabs.visibility"),
                    },
                    basics: {
                      name: t("editor.basics.name"),
                      headline: t("editor.basics.headline"),
                      email: t("editor.basics.email"),
                      phone: t("editor.basics.phone"),
                      location: t("editor.basics.location"),
                      linkedIn: t("editor.basics.linkedIn"),
                      website: t("editor.basics.website"),
                      photo: t("editor.basics.photo"),
                      photoUpload: t("editor.basics.photoUpload"),
                      photoRemove: t("editor.basics.photoRemove"),
                    },
                    summary: {
                      label: t("editor.summary.label"),
                      placeholder: t("editor.summary.placeholder"),
                    },
                    experience: {
                      title: t("editor.experience.title"),
                      company: t("editor.experience.company"),
                      location: t("editor.experience.location"),
                      startDate: t("editor.experience.startDate"),
                      endDate: t("editor.experience.endDate"),
                      bullets: t("editor.experience.bullets"),
                      add: t("editor.experience.add"),
                      remove: t("editor.experience.remove"),
                    },
                    education: {
                      institution: t("editor.education.institution"),
                      degree: t("editor.education.degree"),
                      field: t("editor.education.field"),
                      startDate: t("editor.education.startDate"),
                      endDate: t("editor.education.endDate"),
                      description: t("editor.education.description"),
                      add: t("editor.education.add"),
                      remove: t("editor.education.remove"),
                    },
                    skills: {
                      label: t("editor.skills.label"),
                      placeholder: t("editor.skills.placeholder"),
                      add: t("editor.skills.add"),
                    },
                    languages: {
                      label: t("editor.languages.label"),
                      placeholder: t("editor.languages.placeholder"),
                      add: t("editor.languages.add"),
                    },
                    visibility: {
                      title: t("editor.visibility.title"),
                      description: t("editor.visibility.description"),
                      summary: t("editor.visibility.summary"),
                      experience: t("editor.visibility.experience"),
                      education: t("editor.visibility.education"),
                      skills: t("editor.visibility.skills"),
                      languages: t("editor.visibility.languages"),
                      contentLimitsTitle: t("editor.visibility.contentLimitsTitle"),
                      contentLimitsDescription: t("editor.visibility.contentLimitsDescription"),
                      maxExperience: t("editor.visibility.maxExperience"),
                      maxEducation: t("editor.visibility.maxEducation"),
                      maxSkills: t("editor.visibility.maxSkills"),
                      maxBulletsPerJob: t("editor.visibility.maxBulletsPerJob"),
                      summaryMaxChars: t("editor.visibility.summaryMaxChars"),
                      fitsOnePage: t("editor.visibility.fitsOnePage"),
                      overflows: t("editor.visibility.overflows"),
                      autoFit: t("editor.visibility.autoFit"),
                      fitting: t("editor.visibility.fitting"),
                    },
                  }}
                />

                {showDebug && (
                  <DebugPanel rawPages={rawPages} parsedCv={cv} />
                )}
              </div>

              {/* Preview */}
              <div>
                <div className="print:hidden mb-2">
                  <h2 className="text-sm font-medium text-muted-foreground">
                    {t("preview.title")}
                  </h2>
                </div>
                {(() => {
                  const trim = computeTrimInfo(cv, renderModel);
                  const parts: string[] = [];
                  if (trim.experienceHidden > 0)
                    parts.push(`${renderModel.experience.length} of ${cv.experience.length} jobs`);
                  if (trim.educationHidden > 0)
                    parts.push(`${renderModel.education.length} of ${cv.education.length} education`);
                  if (trim.skillsHidden > 0)
                    parts.push(`${renderModel.skills.length} of ${cv.skills.length} skills`);
                  if (trim.summaryTruncated)
                    parts.push("summary truncated");
                  if (metrics && !metrics.fits)
                    parts.push(`~${metrics.estimatedPages} pages`);
                  if (parts.length === 0) return null;
                  return (
                    <div className="print:hidden mb-2 flex items-start gap-2 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-800">
                      <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" />
                      <span>
                        {t("preview.trimWarning", { details: parts.join(", ") })}
                      </span>
                    </div>
                  );
                })()}
                <CvPreview renderModel={renderModel} templateId={templateId} />
                <MeasureView templateId={templateId} renderModel={renderModel} onMeasure={setMetrics} />
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
