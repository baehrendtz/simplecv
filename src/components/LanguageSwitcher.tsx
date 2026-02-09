"use client";

import { useRouter, usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

const LOCALES = ["en", "sv"] as const;
const LABELS: Record<string, string> = { en: "EN", sv: "SV" };

interface LanguageSwitcherProps {
  locale: string;
}

export function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (newLocale: string) => {
    const newPath = pathname.replace(`/${locale}`, `/${newLocale}`);
    router.push(newPath);
  };

  return (
    <div className="flex gap-1">
      {LOCALES.map((loc) => (
        <Button
          key={loc}
          variant={loc === locale ? "default" : "ghost"}
          size="sm"
          onClick={() => switchLocale(loc)}
          className="min-w-[40px]"
        >
          {LABELS[loc]}
        </Button>
      ))}
    </div>
  );
}
