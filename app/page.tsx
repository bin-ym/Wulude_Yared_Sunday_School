"use client";

import Link from "next/link";
import Image from "next/image";
import LanguageToggle from "@/components/LanguageToggle";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui";

export default function Home() {
  const { t } = useI18n();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-primary selection:text-primary-foreground">
      {/* Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-20 max-w-screen-xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-full border border-border shadow-sm">
              <Image
                src="/Wulude_Yared_logo.png"
                alt="Logo"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight leading-none text-foreground/90">
                {t("brand.name")}
              </h1>
              <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-widest">
                {t("brand.subtitle")}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <LanguageToggle />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-20 text-center bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-background to-background">
        <div className="max-w-4xl space-y-8 animate-in fade-in zoom-in duration-700 slide-in-from-bottom-4">
          {/* Logo Big */}
          <div className="mx-auto relative h-32 w-32 md:h-40 md:w-40 mb-8 drop-shadow-2xl">
            <Image
              src="/Wulude_Yared_logo.png"
              alt="Logo"
              fill
              className="object-contain"
              priority
            />
          </div>

          <div className="space-y-6">
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight lg:text-7xl bg-gradient-to-br from-foreground to-foreground/60 bg-clip-text text-transparent pb-2">
              {t("hero.title")}
            </h2>
            <p className="text-xl text-muted-foreground max-w-[42rem] mx-auto leading-relaxed">
              {t("hero.body")}
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 mt-10">
            <Link href="/login">
              <Button
                size="lg"
                className="rounded-full h-12 px-8 text-base shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all hover:scale-105 active:scale-95 duration-200"
              >
                {t("cta.login")}
              </Button>
            </Link>
            <Link href="/admin">
              <Button
                variant="outline"
                size="lg"
                className="rounded-full h-12 px-8 text-base hover:bg-muted/50 border-input/60 hover:border-input transition-all"
              >
                {t("cta.admin")}
              </Button>
            </Link>
          </div>
        </div>

        {/* Features / Visuals */}
        <div className="mt-24 w-full max-w-6xl rounded-2xl border border-border/50 bg-card/50 text-card-foreground shadow-2xl overflow-hidden backdrop-blur-sm animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
          <div className="h-64 md:h-96 bg-gradient-to-tr from-muted/30 via-muted/10 to-background flex items-center justify-center relative group">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 group-hover:opacity-15 transition-opacity duration-700"></div>
            <div className="z-10 text-center space-y-2">
              <p className="text-lg font-medium text-foreground/80">
                Streamlined Attendance Tracking
              </p>
              <p className="text-sm text-muted-foreground">
                Secure • Offline-First • Fast
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-border/40 py-8 text-center text-sm text-muted-foreground bg-muted/20">
        <p>
          &copy; {new Date().getFullYear()} Wulude Yared Sunday School. All
          rights reserved.
        </p>
      </footer>
    </div>
  );
}
