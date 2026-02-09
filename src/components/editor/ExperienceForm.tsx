"use client";

import { useFormContext, useFieldArray, Controller } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Trash2, Plus } from "lucide-react";
import type { CvModel } from "@/lib/model/CvModel";

interface ExperienceFormProps {
  labels: {
    title: string;
    company: string;
    location: string;
    startDate: string;
    endDate: string;
    bullets: string;
    add: string;
    remove: string;
  };
}

export function ExperienceForm({ labels }: ExperienceFormProps) {
  const { register, control } = useFormContext<CvModel>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "experience",
  });

  return (
    <div className="space-y-4">
      {fields.map((field, index) => (
        <div key={field.id} className="space-y-3">
          {index > 0 && <Separator />}
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium">#{index + 1}</span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => remove(index)}
            >
              <Trash2 className="h-4 w-4 mr-1" />
              {labels.remove}
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label className="text-xs">{labels.title}</Label>
              <Input {...register(`experience.${index}.title`)} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">{labels.company}</Label>
              <Input {...register(`experience.${index}.company`)} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">{labels.location}</Label>
              <Input {...register(`experience.${index}.location`)} />
            </div>
            <div className="space-y-1 col-span-2 grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label className="text-xs">{labels.startDate}</Label>
                <Input {...register(`experience.${index}.startDate`)} />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">{labels.endDate}</Label>
                <Input {...register(`experience.${index}.endDate`)} />
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <Label className="text-xs">{labels.bullets}</Label>
            <Controller
              control={control}
              name={`experience.${index}.bullets`}
              render={({ field: bulletField }) => (
                <Textarea
                  rows={4}
                  value={(bulletField.value ?? []).join("\n")}
                  onChange={(e) => {
                    const lines = e.target.value.split("\n");
                    bulletField.onChange(lines);
                  }}
                />
              )}
            />
          </div>
        </div>
      ))}

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() =>
          append({
            title: "",
            company: "",
            location: "",
            startDate: "",
            endDate: "",
            description: "",
            bullets: [],
          })
        }
      >
        <Plus className="h-4 w-4 mr-1" />
        {labels.add}
      </Button>
    </div>
  );
}
