"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { Header } from "@/components/Header";
import { FileText } from "lucide-react";

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login, register, user } = useAuth();
  const { t } = useLanguage();
  const router = useRouter();

  if (user) {
    router.replace("/dashboard");
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      let ok = false;
      if (mode === "login") {
        ok = await login(email, password);
        if (!ok) setError(t("authError"));
      } else {
        if (!name.trim()) {
          setError(t("required"));
          setLoading(false);
          return;
        }
        ok = await register(email, password, name.trim());
        if (!ok) setError("Email already registered / Email уже зарегистрирован");
      }
      if (ok) router.push("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-700 dark:bg-zinc-900";

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <FileText className="h-6 w-6" />
            </div>
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
              {mode === "login" ? t("loginTitle") : t("registerTitle")}
            </h1>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
          >
            {mode === "register" && (
              <div className="mb-4">
                <label className="mb-1.5 block text-sm font-medium">{t("name")}</label>
                <input
                  className={inputClass}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}
            <div className="mb-4">
              <label className="mb-1.5 block text-sm font-medium">{t("email")}</label>
              <input
                type="email"
                className={inputClass}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="mb-6">
              <label className="mb-1.5 block text-sm font-medium">{t("password")}</label>
              <input
                type="password"
                className={inputClass}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={4}
              />
            </div>

            {error && (
              <div className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600 dark:bg-red-950/40 dark:text-red-400">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
            >
              {loading ? t("loading") : mode === "login" ? t("login") : t("register")}
            </button>

            <p className="mt-4 text-center text-sm text-zinc-600 dark:text-zinc-400">
              {mode === "login" ? (
                <>
                  {t("noAccount")}{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setMode("register");
                      setError("");
                    }}
                    className="font-medium text-indigo-600 hover:underline"
                  >
                    {t("register")}
                  </button>
                </>
              ) : (
                <>
                  {t("haveAccount")}{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setMode("login");
                      setError("");
                    }}
                    className="font-medium text-indigo-600 hover:underline"
                  >
                    {t("login")}
                  </button>
                </>
              )}
            </p>
          </form>

          <p className="mt-6 text-center text-xs text-zinc-500">
            Demo auth uses localStorage. Replace with Clerk / Supabase for production.
          </p>
        </div>
      </main>
    </div>
  );
}
