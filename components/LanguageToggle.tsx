"use client";

import { useI18n } from "@/lib/i18n";
import { Button } from "./ui";

export default function LanguageToggle() {
  const { lang, setLang } = useI18n();

  return (
    <div className="flex gap-1 bg-muted p-1 rounded-lg">
      <button
        onClick={() => setLang("en")}
        className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${lang === "en" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
      >
        EN
      </button>
      <button
        onClick={() => setLang("am")}
        className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${lang === "am" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
      >
        {lang === "am" ? "አማርኛ" : "አማርኛ"}
      </button>
    </div>
  );
}
