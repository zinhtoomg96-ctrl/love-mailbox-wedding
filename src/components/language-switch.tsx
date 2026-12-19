"use client";

import type { Language } from "@/lib/copy";

const OPTIONS: { id: Language; label: string }[] = [
  { id: "my", label: "မြန်မာ" },
  { id: "en", label: "EN" },
  { id: "ja", label: "日本語" },
];

export function LanguageSwitch({
  language,
  onChange,
}: {
  language: Language;
  onChange: (language: Language) => void;
}) {
  return (
    <div className="lang-pill" role="group" aria-label="Language">
      {OPTIONS.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={language === option.id}
          onClick={() => onChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
