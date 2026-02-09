"use client";

import { useFormContext, Controller } from "react-hook-form";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CheckCircle2, AlertTriangle, Loader2 } from "lucide-react";
import type { CvModel } from "@/lib/model/CvModel";
import type { DisplaySettings } from "@/lib/model/DisplaySettings";
import type { LayoutMetrics } from "@/lib/fitting/types";

interface SectionVisibilityTogglesProps {
  labels: {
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
  displaySettings?: DisplaySettings;
  onDisplaySettingsChange?: (s: DisplaySettings) => void;
  metrics?: LayoutMetrics | null;
  isFitting?: boolean;
  onAutoFit?: () => void;
}

const SECTIONS = [
  "summary",
  "experience",
  "education",
  "skills",
  "languages",
] as const;

const LIMIT_FIELDS = [
  { key: "maxExperience" as const, min: 1, max: 20, step: 1 },
  { key: "maxEducation" as const, min: 1, max: 10, step: 1 },
  { key: "maxSkills" as const, min: 1, max: 30, step: 1 },
  { key: "maxBulletsPerJob" as const, min: 0, max: 10, step: 1 },
  { key: "summaryMaxChars" as const, min: 50, max: 1000, step: 50 },
] as const;

export function SectionVisibilityToggles({
  labels,
  displaySettings,
  onDisplaySettingsChange,
  metrics,
  isFitting,
  onAutoFit,
}: SectionVisibilityTogglesProps) {
  const { control } = useFormContext<CvModel>();

  return (
    <div className="space-y-4">
      {/* Fit status indicator */}
      {metrics && (
        <div
          className={cn(
            "flex items-center gap-2 rounded-md border px-3 py-2 text-sm",
            metrics.fits
              ? "border-green-300 bg-green-50 text-green-800"
              : "border-amber-300 bg-amber-50 text-amber-800",
          )}
        >
          {metrics.fits ? (
            <>
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{labels.fitsOnePage}</span>
            </>
          ) : (
            <>
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>
                {labels.overflows.replace("{pages}", String(metrics.estimatedPages))}
              </span>
            </>
          )}
        </div>
      )}

      {/* Auto-fit button */}
      {metrics && !metrics.fits && onAutoFit && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-full"
          disabled={isFitting}
          onClick={onAutoFit}
        >
          {isFitting ? (
            <>
              <Loader2 className="h-4 w-4 mr-1 animate-spin" />
              {labels.fitting}
            </>
          ) : (
            labels.autoFit
          )}
        </Button>
      )}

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
            <div className="flex items-center justify-between">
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

      {displaySettings && onDisplaySettingsChange && (
        <>
          <Separator />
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
        </>
      )}
    </div>
  );
}
