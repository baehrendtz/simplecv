"use client";

import { Button } from "@/components/ui/button";
import { templates } from "@/templates/templateRegistry";

interface TemplateSwitcherProps {
  activeId: string;
  onSelect: (id: string) => void;
  label: string;
}

export function TemplateSwitcher({ activeId, onSelect, label }: TemplateSwitcherProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium text-muted-foreground">{label}:</span>
      {Object.entries(templates).map(([id, entry]) => (
        <Button
          key={id}
          variant={id === activeId ? "default" : "outline"}
          size="sm"
          onClick={() => onSelect(id)}
        >
          {entry.name}
        </Button>
      ))}
    </div>
  );
}
