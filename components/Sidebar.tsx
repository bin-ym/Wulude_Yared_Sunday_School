"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n";

const navItems = [
  { href: "/admin", key: "nav.dashboard" },
  { href: "/admin/students", key: "nav.students" },
  { href: "/admin/classes", key: "nav.classes" },
  { href: "/admin/coordinators", key: "nav.coordinators" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { t } = useI18n();

  return (
    <aside className="flex w-64 flex-col gap-6 border-r border-[var(--border)] bg-[rgba(255,250,242,0.85)] px-6 py-8">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-[var(--ink-soft)]">
          {t("brand.subtitle")}
        </p>
        <h2 className="text-2xl font-semibold">{t("brand.name")}</h2>
      </div>
      <nav className="flex flex-col gap-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
              pathname === item.href
                ? "bg-[var(--brand)] text-white"
                : "text-[var(--ink-soft)] hover:bg-[#f3e2cf]"
            }`}
          >
            {t(item.key)}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
