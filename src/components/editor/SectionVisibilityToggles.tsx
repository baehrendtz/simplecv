"use client";

import { useFormContext, Controller } from "react-hook-form";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import type { CvModel } from "@/lib/model/CvModel";

interface SectionVisibilityTogglesProps {
  labels: {
    title: string;
    description: string;
    summary: string;
    experience: string;
    education: string;
    skills: string;
    languages: string;
  };
}

const SECTIONS = [
  "summary",
  "experience",
  "education",
  "skills",
  "languages",
] as const;

export function SectionVisibilityToggles({ labels }: SectionVisibilityTogglesProps) {
  const { control } = useFormContext<CvModel>();

  return (
    <div className="space-y-4">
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
    </div>
  );
}
