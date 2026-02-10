"use client";

import LanguageToggle from "@/components/LanguageToggle";

export default function Header({ title }: { title: string }) {
  return (
    <header className="flex items-center justify-between border-b border-[var(--border)] pb-4">
      <h1 className="text-3xl font-semibold">{title}</h1>
      <LanguageToggle />
    </header>
  );
}
