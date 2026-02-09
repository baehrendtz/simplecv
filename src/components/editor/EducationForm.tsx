"use client";

import { useFormContext, useFieldArray } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Trash2, Plus } from "lucide-react";
import type { CvModel } from "@/lib/model/CvModel";

interface EducationFormProps {
  labels: {
    institution: string;
    degree: string;
    field: string;
    startDate: string;
    endDate: string;
    description: string;
    add: string;
    remove: string;
  };
}

export function EducationForm({ labels }: EducationFormProps) {
  const { register, control } = useFormContext<CvModel>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "education",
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
            <div className="space-y-1 col-span-2">
              <Label className="text-xs">{labels.institution}</Label>
              <Input {...register(`education.${index}.institution`)} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">{labels.degree}</Label>
              <Input {...register(`education.${index}.degree`)} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">{labels.field}</Label>
              <Input {...register(`education.${index}.field`)} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">{labels.startDate}</Label>
              <Input {...register(`education.${index}.startDate`)} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">{labels.endDate}</Label>
              <Input {...register(`education.${index}.endDate`)} />
            </div>
          </div>

          <div className="space-y-1">
            <Label className="text-xs">{labels.description}</Label>
            <Textarea rows={2} {...register(`education.${index}.description`)} />
          </div>
        </div>
      ))}

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() =>
          append({
            institution: "",
            degree: "",
            field: "",
            startDate: "",
            endDate: "",
            description: "",
          })
        }
      >
        <Plus className="h-4 w-4 mr-1" />
        {labels.add}
      </Button>
    </div>
  );
}
