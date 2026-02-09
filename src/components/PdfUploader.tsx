"use client";

import { useCallback, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";

interface PdfUploaderProps {
  onFileSelected: (file: File) => void;
  processing: boolean;
  uploadLabel: string;
  dropzoneLabel: string;
  processingLabel: string;
  startFromScratchLabel: string;
  onStartFromScratch: () => void;
}

export function PdfUploader({
  onFileSelected,
  processing,
  uploadLabel,
  dropzoneLabel,
  processingLabel,
  startFromScratchLabel,
  onStartFromScratch,
}: PdfUploaderProps) {
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    (file: File) => {
      if (file.type === "application/pdf") {
        onFileSelected(file);
      }
    },
    [onFileSelected]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-lg mx-auto">
      <Card className="w-full">
        <CardContent className="p-0">
          <div
            className={`flex flex-col items-center justify-center gap-4 p-12 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
              dragOver
                ? "border-primary bg-primary/5"
                : "border-muted-foreground/25 hover:border-primary/50"
            }`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
          >
            <Upload className="h-10 w-10 text-muted-foreground" />
            <div className="text-center">
              <p className="font-medium">{uploadLabel}</p>
              <p className="text-sm text-muted-foreground mt-1">
                {processing ? processingLabel : dropzoneLabel}
              </p>
            </div>
          </div>
          <input
            ref={inputRef}
            type="file"
            accept=".pdf"
            className="hidden"
            onChange={handleChange}
          />
        </CardContent>
      </Card>

      <Button variant="ghost" onClick={onStartFromScratch} disabled={processing}>
        {startFromScratchLabel}
      </Button>
    </div>
  );
}
