"use client";

import { useFormContext, Controller } from "react-hook-form";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { TemplateSwitcher } from "@/components/TemplateSwitcher";
import type { CvModel } from "@/lib/model/CvModel";
import type { DisplaySettings } from "@/lib/model/DisplaySettings";

interface SectionVisibilityTogglesProps {
  labels: {
    title: string;
    description: string;
    summary: string;
    experience: string;
    education: string;
    skills: string;
    languages: string;
    certifications: string;
    contentLimitsTitle: string;
    contentLimitsDescription: string;
    maxExperience: string;
    maxEducation: string;
    maxSkills: string;
    maxBulletsPerJob: string;
    summaryMaxChars: string;
    maxCertifications: string;
    simplifyLocationsTitle: string;
    simplifyLocationsDescription: string;
    simplifyLocations: string;
    template: string;
  };
  displaySettings?: DisplaySettings;
  onDisplaySettingsChange?: (s: DisplaySettings) => void;
  templateId: string;
  onTemplateSelect: (id: string) => void;
}

const SECTIONS = [
  "summary",
  "experience",
  "education",
  "skills",
  "languages",
  "certifications",
] as const;

const LIMIT_FIELDS = [
  { key: "maxExperience" as const, min: 1, max: 50, step: 1 },
  { key: "maxEducation" as const, min: 1, max: 10, step: 1 },
  { key: "maxSkills" as const, min: 1, max: 30, step: 1 },
  { key: "maxBulletsPerJob" as const, min: 0, max: 10, step: 1 },
  { key: "summaryMaxChars" as const, min: 50, max: 1000, step: 50 },
  { key: "maxCertifications" as const, min: 1, max: 20, step: 1 },
] as const;

export function SectionVisibilityToggles({
  labels,
  displaySettings,
  onDisplaySettingsChange,
  templateId,
  onTemplateSelect,
}: SectionVisibilityTogglesProps) {
  const { control } = useFormContext<CvModel>();

  return (
    <div className="space-y-4">
      {/* Template selection */}
      <div className="rounded-lg border bg-card p-4 space-y-3">
        <h3 className="text-sm font-medium">{labels.template}</h3>
        <TemplateSwitcher activeId={templateId} onSelect={onTemplateSelect} />
      </div>

      {/* Section visibility */}
      <div className="rounded-lg border bg-card p-4 space-y-3">
        <div>
          <h3 className="text-sm font-medium">{labels.title}</h3>
          <p className="text-xs text-muted-foreground">{labels.description}</p>
        </div>
        {SECTIONS.map((section) => (
          <Controller
            key={section}
            control={control}
            name={`sectionsVisibility.${section}`}
            render={({ field }) => (
              <div className="flex items-center justify-between py-0.5">
                <Label htmlFor={`vis-${section}`} className="text-sm">
                  {labels[section]}
                </Label>
                <Switch
                  id={`vis-${section}`}
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </div>
            )}
          />
        ))}
      </div>

      {displaySettings && onDisplaySettingsChange && (
        <>
          {/* Content limits */}
          <div className="rounded-lg border bg-card p-4 space-y-3">
            <div>
              <h3 className="text-sm font-medium">{labels.contentLimitsTitle}</h3>
              <p className="text-xs text-muted-foreground">
                {labels.contentLimitsDescription}
              </p>
            </div>
            {LIMIT_FIELDS.map(({ key, min, max, step }) => (
              <div key={key} className="flex items-center justify-between gap-4">
                <Label htmlFor={`limit-${key}`} className="text-sm shrink-0">
                  {labels[key]}
                </Label>
                <Input
                  id={`limit-${key}`}
                  type="number"
                  min={min}
                  max={max}
                  step={step}
                  value={displaySettings[key]}
                  onChange={(e) => {
                    const val = parseInt(e.target.value, 10);
                    if (!isNaN(val) && val >= min && val <= max) {
                      onDisplaySettingsChange({
                        ...displaySettings,
                        [key]: val,
                      });
                    }
                  }}
                  className="w-20 text-right"
                />
              </div>
            ))}
          </div>

          {/* Location formatting */}
          <div className="rounded-lg border bg-card p-4 space-y-3">
            <div>
              <h3 className="text-sm font-medium">{labels.simplifyLocationsTitle}</h3>
              <p className="text-xs text-muted-foreground">{labels.simplifyLocationsDescription}</p>
            </div>
            <div className="flex items-center justify-between py-0.5">
              <Label htmlFor="simplify-locations" className="text-sm">
                {labels.simplifyLocations}
              </Label>
              <Switch
                id="simplify-locations"
                checked={displaySettings.simplifyLocations}
                onCheckedChange={(checked) =>
                  onDisplaySettingsChange({ ...displaySettings, simplifyLocations: checked })
                }
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
