"use client";

import { useEffect, useCallback, useRef } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { type CvModel, cvModelSchema } from "@/lib/model/CvModel";
import type { DisplaySettings } from "@/lib/model/DisplaySettings";
import type { LayoutMetrics } from "@/lib/fitting/types";
import { BasicsForm } from "./BasicsForm";
import { SummaryForm } from "./SummaryForm";
import { ExperienceForm } from "./ExperienceForm";
import { EducationForm } from "./EducationForm";
import { SkillsForm } from "./SkillsForm";
import { LanguagesForm } from "./LanguagesForm";
import { SectionVisibilityToggles } from "./SectionVisibilityToggles";

interface CvEditorProps {
  defaultValues: CvModel;
  onUpdate: (cv: CvModel) => void;
  displaySettings?: DisplaySettings;
  onDisplaySettingsChange?: (s: DisplaySettings) => void;
  metrics?: LayoutMetrics | null;
  isFitting?: boolean;
  onAutoFit?: () => void;
  labels: {
    tabs: {
      basics: string;
      summary: string;
      experience: string;
      education: string;
      skills: string;
      languages: string;
      visibility: string;
    };
    basics: {
      name: string;
      headline: string;
      email: string;
      phone: string;
      location: string;
      linkedIn: string;
      website: string;
      photo: string;
      photoUpload: string;
      photoRemove: string;
    };
    summary: { label: string; placeholder: string };
    experience: {
      title: string;
      company: string;
      location: string;
      startDate: string;
      endDate: string;
      bullets: string;
      add: string;
      remove: string;
    };
    education: {
      institution: string;
      degree: string;
      field: string;
      startDate: string;
      endDate: string;
      description: string;
      add: string;
      remove: string;
    };
    skills: { label: string; placeholder: string; add: string };
    languages: { label: string; placeholder: string; add: string };
    visibility: {
      title: string;
      description: string;
      summary: string;
      experience: string;
      education: string;
      skills: string;
      languages: string;
      contentLimitsTitle: string;
      contentLimitsDescription: string;
      maxExperience: string;
      maxEducation: string;
      maxSkills: string;
      maxBulletsPerJob: string;
      summaryMaxChars: string;
      fitsOnePage: string;
      overflows: string;
      autoFit: string;
      fitting: string;
    };
  };
}

export function CvEditor({ defaultValues, onUpdate, displaySettings, onDisplaySettingsChange, metrics, isFitting, onAutoFit, labels }: CvEditorProps) {
  const methods = useForm<CvModel>({
    defaultValues,
    resolver: zodResolver(cvModelSchema),
    mode: "onChange",
  });

  const debounceRef = useRef<ReturnType<typeof setTimeout>>(null);

  const handleUpdate = useCallback(
    (data: CvModel) => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => onUpdate(data), 150);
    },
    [onUpdate]
  );

  useEffect(() => {
    const subscription = methods.watch((data) => {
      handleUpdate(data as CvModel);
    });
    return () => subscription.unsubscribe();
  }, [methods, handleUpdate]);

  // Reset form when defaultValues change (e.g., after PDF upload)
  useEffect(() => {
    methods.reset(defaultValues);
  }, [defaultValues, methods]);

  return (
    <FormProvider {...methods}>
      <form className="space-y-4">
        <Tabs defaultValue="basics">
          <TabsList className="flex-wrap h-auto">
            <TabsTrigger value="basics">{labels.tabs.basics}</TabsTrigger>
            <TabsTrigger value="summary">{labels.tabs.summary}</TabsTrigger>
            <TabsTrigger value="experience">{labels.tabs.experience}</TabsTrigger>
            <TabsTrigger value="education">{labels.tabs.education}</TabsTrigger>
            <TabsTrigger value="skills">{labels.tabs.skills}</TabsTrigger>
            <TabsTrigger value="languages">{labels.tabs.languages}</TabsTrigger>
            <TabsTrigger value="visibility">{labels.tabs.visibility}</TabsTrigger>
          </TabsList>

          <TabsContent value="basics">
            <BasicsForm labels={labels.basics} />
          </TabsContent>
          <TabsContent value="summary">
            <SummaryForm
              label={labels.summary.label}
              placeholder={labels.summary.placeholder}
            />
          </TabsContent>
          <TabsContent value="experience">
            <ExperienceForm labels={labels.experience} />
          </TabsContent>
          <TabsContent value="education">
            <EducationForm labels={labels.education} />
          </TabsContent>
          <TabsContent value="skills">
            <SkillsForm labels={labels.skills} />
          </TabsContent>
          <TabsContent value="languages">
            <LanguagesForm labels={labels.languages} />
          </TabsContent>
          <TabsContent value="visibility">
            <SectionVisibilityToggles
              labels={labels.visibility}
              displaySettings={displaySettings}
              onDisplaySettingsChange={onDisplaySettingsChange}
              metrics={metrics}
              isFitting={isFitting}
              onAutoFit={onAutoFit}
            />
          </TabsContent>
        </Tabs>
      </form>
    </FormProvider>
  );
}
