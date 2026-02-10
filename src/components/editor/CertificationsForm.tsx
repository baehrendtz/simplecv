"use client";

import { useState } from "react";
import { useFormContext, Controller } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";
import type { CvModel } from "@/lib/model/CvModel";

interface CertificationsFormProps {
  labels: {
    label: string;
    placeholder: string;
    add: string;
  };
}

export function CertificationsForm({ labels }: CertificationsFormProps) {
  const { control } = useFormContext<CvModel>();
  const [input, setInput] = useState("");

  return (
    <Controller
      control={control}
      name="certifications"
      render={({ field }) => {
        const certifications = field.value ?? [];

        const addCertification = () => {
          const trimmed = input.trim();
          if (trimmed && !certifications.includes(trimmed)) {
            field.onChange([...certifications, trimmed]);
            setInput("");
          }
        };

        const removeCertification = (index: number) => {
          field.onChange(certifications.filter((_, i) => i !== index));
        };

        return (
          <div className="space-y-3">
            <Label className="text-xs">{labels.label}</Label>
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={labels.placeholder}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addCertification();
                  }
                }}
              />
              <Button type="button" variant="outline" size="sm" onClick={addCertification}>
                {labels.add}
              </Button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {certifications.map((cert, i) => (
                <Badge key={i} variant="secondary" className="gap-1">
                  {cert}
                  <button
                    type="button"
                    onClick={() => removeCertification(i)}
                    className="hover:text-destructive"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </div>
        );
      }}
    />
  );
}
