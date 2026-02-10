"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import QRCodeCard from "@/components/QRCodeCard";
import { apiFetch } from "@/lib/api";
import { useI18n } from "@/lib/i18n";

export default function StudentCardPage() {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const { t } = useI18n();
  const [student, setStudent] = useState<any | null>(null);

  useEffect(() => {
    if (!id) return;
    apiFetch(`/api/students/${id}`).then(setStudent).catch(() => setStudent(null));
  }, [id]);

  if (!student) {
    return <p>Loading...</p>;
  }

  return (
    <div className="app-shell flex flex-col items-center gap-6 px-6 py-10">
      <div className="no-print flex w-full max-w-xl items-center justify-between">
        <h1 className="text-2xl font-semibold">{t("card.title")}</h1>
        <button className="btn-primary rounded-full px-6 py-2 text-sm" onClick={() => window.print()}>
          {t("card.print")}
        </button>
      </div>
      <QRCodeCard student={student} />
    </div>
  );
}
