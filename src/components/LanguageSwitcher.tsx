"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className={cn("flex items-center gap-1 rounded-lg border border-zinc-200 bg-white p-1 dark:border-zinc-700 dark:bg-zinc-900", className)}>
      <button
        onClick={() => setLang("ru")}
        className={cn(
          "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
          lang === "ru"
            ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
            : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
        )}
      >
        RU
      </button>
      <button
        onClick={() => setLang("en")}
        className={cn(
          "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
          lang === "en"
            ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
            : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
        )}
      >
        EN
      </button>
    </div>
  );
}
