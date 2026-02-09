import type { ReactNode } from "react";
import { MapPin, Mail, Phone, Linkedin, Globe } from "lucide-react";
import type { CvModel } from "@/lib/model/CvModel";
import { cn } from "@/lib/utils";

/**
 * Abbreviate a month+year string: "September 2025" → "Sep 2025",
 * "Mars 2023" → "Mar 2023", "Oktober 2018" → "Okt 2018".
 * Passes through year-only ("2025"), "Present", or unrecognized strings.
 */
function shortenDate(raw: string): string {
  const trimmed = raw.trim();
  const match = trimmed.match(/^([A-Za-zÀ-ÖØ-öø-ÿ]+)\s+(\d{4})$/);
  if (!match) return trimmed;
  const month = match[1];
  const year = match[2];
  const short = month.charAt(0).toUpperCase() + month.slice(1, 3).toLowerCase();
  return `${short} ${year}`;
}

/**
 * Format a date range like "Sep 2025 – Present".
 * Abbreviates month names for compact display.
 */
export function formatDateRange(startDate: string, endDate: string): string {
  if (!startDate && !endDate) return "";
  if (startDate && !endDate) return shortenDate(startDate);
  if (!startDate && endDate) return shortenDate(endDate);
  return `${shortenDate(startDate)} – ${shortenDate(endDate)}`;
}

export interface ContactItem {
  icon: ReactNode;
  value: string;
}

/**
 * Returns filtered non-empty contact items with matching icons.
 * Templates choose how to render them (list, inline, grid, etc.).
 */
export function getContactItems(cv: CvModel): ContactItem[] {
  const items: { icon: ReactNode; value: string; raw: string }[] = [
    { icon: <MapPin className="h-3 w-3" />, value: cv.location, raw: cv.location },
    { icon: <Mail className="h-3 w-3" />, value: cv.email, raw: cv.email },
    { icon: <Phone className="h-3 w-3" />, value: cv.phone, raw: cv.phone },
    { icon: <Linkedin className="h-3 w-3" />, value: cv.linkedIn, raw: cv.linkedIn },
    { icon: <Globe className="h-3 w-3" />, value: cv.website, raw: cv.website },
  ];
  return items.filter((item) => item.raw);
}

/**
 * Reusable section heading. Templates can override style via className.
 */
export function SectionTitle({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        "text-[8pt] font-bold uppercase tracking-wider border-b pb-px mb-1",
        className,
      )}
    >
      {children}
    </h2>
  );
}

/**
 * Shared footer for all CV templates.
 * Use inside a flex-col parent with min-h so `mt-auto` pushes it to the bottom.
 */
export function CvFooter({
  name,
  className,
  accentBar,
  accentColor = "bg-gray-700",
  rightText = "Page 1 of 1",
}: {
  name: string;
  className?: string;
  accentBar?: boolean;
  accentColor?: string;
  rightText?: string;
}) {
  return (
    <footer className={cn("mt-auto", className)}>
      {accentBar && <div className={cn("h-1.5", accentColor)} />}
      <div
        className={cn(
          "flex justify-between pt-1 pb-1.5",
          accentBar
            ? "text-[8pt] text-gray-600"
            : "text-[7pt] text-gray-400 border-t border-gray-200",
        )}
      >
        <span className={accentBar ? "font-semibold" : undefined}>{name}</span>
        <span>{rightText}</span>
      </div>
    </footer>
  );
}
