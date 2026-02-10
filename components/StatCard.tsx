import React from "react";

export default function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="card rounded-2xl p-6">
      <p className="text-sm text-[var(--ink-soft)]">{label}</p>
      <p className="mt-3 text-3xl font-semibold">{value}</p>
    </div>
  );
}
