"use client";

import { useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { CvModel } from "@/lib/model/CvModel";

interface BasicsFormProps {
  labels: {
    name: string;
    headline: string;
    email: string;
    phone: string;
    location: string;
    linkedIn: string;
    website: string;
  };
}

export function BasicsForm({ labels }: BasicsFormProps) {
  const { register } = useFormContext<CvModel>();

  const fields = [
    { name: "name" as const, label: labels.name },
    { name: "headline" as const, label: labels.headline },
    { name: "email" as const, label: labels.email },
    { name: "phone" as const, label: labels.phone },
    { name: "location" as const, label: labels.location },
    { name: "linkedIn" as const, label: labels.linkedIn },
    { name: "website" as const, label: labels.website },
  ];

  return (
    <div className="space-y-3">
      {fields.map((field) => (
        <div key={field.name} className="space-y-1">
          <Label htmlFor={field.name} className="text-xs">
            {field.label}
          </Label>
          <Input id={field.name} {...register(field.name)} />
        </div>
      ))}
    </div>
  );
}
