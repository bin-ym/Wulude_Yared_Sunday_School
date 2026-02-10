"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Button,
} from "@/components/ui";
import { useI18n } from "@/lib/i18n";
import Link from "next/link";
import Image from "next/image";
import { Loader2 } from "lucide-react";

export default function LoginPage() {
  const { login } = useAuth();
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await login(email, password);
    } catch (err) {
      setError("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4 py-12 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none"></div>

      <Card className="w-full max-w-md shadow-2xl border-white/20 bg-background/80 backdrop-blur-xl ring-1 ring-black/5">
        <CardHeader className="space-y-2 text-center pb-8 pt-8">
          <div className="mx-auto relative h-20 w-20 mb-2 drop-shadow-md transition-transform hover:scale-105 duration-300">
            <Image
              src="/Wulude_Yared_logo.png"
              alt="Logo"
              fill
              className="object-contain"
            />
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight text-foreground">
            {t("login.title")}
          </CardTitle>
          <p className="text-sm text-muted-foreground">Access your dashboard</p>
        </CardHeader>
        <CardContent className="px-8 pb-8">
          {error && (
            <div className="mb-6 p-3 rounded-lg bg-destructive/5 text-destructive text-sm font-medium border border-destructive/10 text-center animate-in fade-in slide-in-from-top-2">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase text-muted-foreground tracking-wider ml-1">
                {t("login.email")}
              </label>
              <Input
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-muted/40 border-muted-foreground/20 focus:bg-background h-11 transition-all"
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold uppercase text-muted-foreground tracking-wider ml-1">
                  {t("login.password")}
                </label>
                <Link
                  href="#"
                  className="text-xs text-primary font-medium hover:underline hover:text-primary/80 transition-colors"
                >
                  Forgot?
                </Link>
              </div>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-muted/40 border-muted-foreground/20 focus:bg-background h-11 transition-all"
              />
            </div>
            <Button
              type="submit"
              className="w-full h-11 mt-2 text-base font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all rounded-lg"
              disabled={loading}
            >
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {t("login.submit")}
            </Button>
          </form>

          <div className="mt-8 pt-6 border-t border-border/30 text-center text-sm text-muted-foreground">
            <Link
              href="/"
              className="hover:text-primary transition-colors inline-flex items-center gap-1 group"
            >
              <span className="group-hover:-translate-x-1 transition-transform duration-200">
                &larr;
              </span>{" "}
              Back to Home
            </Link>
          </div>
        </CardContent>
      </Card>

      <div className="absolute bottom-6 text-xs text-muted-foreground/60">
        Secure System • V1.0.0
      </div>
    </div>
  );
}
