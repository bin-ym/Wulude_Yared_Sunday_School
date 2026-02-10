"use client";

import { useState } from "react";
import { apiFetch } from "@/lib/api";
import { useI18n } from "@/lib/i18n";

export default function ClassForm({ onCreated }: { onCreated: () => void }) {
  const { t } = useI18n();
  const [name, setName] = useState("");
  const [level, setLevel] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    await apiFetch("/api/classes", {
      method: "POST",
      body: JSON.stringify({ name, level, notes }),
    });
    setName("");
    setLevel("");
    setNotes("");
    onCreated();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <input className="rounded-xl border border-[var(--border)] px-4 py-2" placeholder={t("form.name")} value={name} onChange={(e) => setName(e.target.value)} required />
      <input className="rounded-xl border border-[var(--border)] px-4 py-2" placeholder={t("form.level")} value={level} onChange={(e) => setLevel(e.target.value)} />
      <textarea className="rounded-xl border border-[var(--border)] px-4 py-2" placeholder={t("form.notes")} value={notes} onChange={(e) => setNotes(e.target.value)} />
      <button type="submit" className="btn-primary rounded-full px-6 py-2 text-sm">{t("form.save")}</button>
    </form>
  );
}
