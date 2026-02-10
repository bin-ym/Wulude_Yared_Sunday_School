"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { useI18n } from "@/lib/i18n";

export default function CoordinatorForm({ onCreated }: { onCreated: () => void }) {
  const { t } = useI18n();
  const [classes, setClasses] = useState<any[]>([]);
  const [form, setForm] = useState({ name: "", email: "", password: "", classIds: [] as string[] });

  useEffect(() => {
    apiFetch("/api/classes").then(setClasses).catch(() => setClasses([]));
  }, []);

  const toggleClass = (id: string) => {
    setForm((prev) => {
      const exists = prev.classIds.includes(id);
      return { ...prev, classIds: exists ? prev.classIds.filter((c) => c != id) : [...prev.classIds, id] };
    });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    await apiFetch("/api/coordinators", {
      method: "POST",
      body: JSON.stringify(form),
    });
    setForm({ name: "", email: "", password: "", classIds: [] });
    onCreated();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <input className="rounded-xl border border-[var(--border)] px-4 py-2" placeholder={t("form.name")} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
      <input className="rounded-xl border border-[var(--border)] px-4 py-2" placeholder={t("form.email")} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
      <input type="password" className="rounded-xl border border-[var(--border)] px-4 py-2" placeholder={t("form.password")} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
      <div className="flex flex-wrap gap-2">
        {classes.map((c) => (
          <button
            key={c._id}
            type="button"
            onClick={() => toggleClass(c._id)}
            className={`badge rounded-full px-3 py-1 text-xs ${form.classIds.includes(c._id) ? "btn-primary" : ""}`}
          >
            {c.name}
          </button>
        ))}
      </div>
      <button type="submit" className="btn-primary rounded-full px-6 py-2 text-sm">{t("form.save")}</button>
    </form>
  );
}
