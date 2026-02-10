"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { useI18n } from "@/lib/i18n";

export default function AttendanceScanner() {
  const { t } = useI18n();
  const [qrToken, setQrToken] = useState("");
  const [studentId, setStudentId] = useState("");
  const [classId, setClassId] = useState("");
  const [classes, setClasses] = useState<any[]>([]);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    apiFetch("/api/users/me")
      .then((user) => {
        if (!user.classIds?.length) return apiFetch("/api/classes");
        const ids = user.classIds.map((id: any) => id.toString());
        return apiFetch("/api/classes").then((all) =>
          all.filter((c: any) => ids.includes(c._id))
        );
      })
      .then(setClasses)
      .catch(() => setClasses([]));
  }, []);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setMessage(null);
    try {
      await apiFetch("/api/attendance", {
        method: "POST",
        body: JSON.stringify({
          qrToken: qrToken || undefined,
          studentId: studentId || undefined,
          classId,
          scanMethod: qrToken ? "qr" : "manual",
        }),
      });
      setQrToken("");
      setStudentId("");
      setMessage(t("attendance.success"));
    } catch (error) {
      setMessage(t("attendance.error"));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card flex flex-col gap-4 rounded-2xl p-6">
      <div className="grid gap-3 md:grid-cols-2">
        <input
          className="rounded-xl border border-[var(--border)] px-4 py-2"
          placeholder={t("attendance.qr")}
          value={qrToken}
          onChange={(e) => setQrToken(e.target.value)}
        />
        <input
          className="rounded-xl border border-[var(--border)] px-4 py-2"
          placeholder={t("attendance.manual")}
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
        />
      </div>
      <select
        className="rounded-xl border border-[var(--border)] px-4 py-2"
        value={classId}
        onChange={(e) => setClassId(e.target.value)}
        required
      >
        <option value="">{t("form.class")}</option>
        {classes.map((c) => (
          <option key={c._id} value={c._id}>
            {c.name}
          </option>
        ))}
      </select>
      <button type="submit" className="btn-primary rounded-full px-6 py-2 text-sm">
        {t("attendance.submit")}
      </button>
      {message && <p className="text-sm text-[var(--ink-soft)]">{message}</p>}
    </form>
  );
}
