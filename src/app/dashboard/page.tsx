"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { Header } from "@/components/Header";
import { getProposals, deleteProposal } from "@/lib/proposals";
import { ProposalData } from "@/types";
import { formatDate } from "@/lib/utils";
import { Plus, FileText, Trash2, ExternalLink } from "lucide-react";

export default function DashboardPage() {
  const { user, isLoading } = useAuth();
  const { t, lang } = useLanguage();
  const router = useRouter();
  const [proposals, setProposals] = useState<ProposalData[]>([]);

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/login");
    }
  }, [user, isLoading, router]);

  useEffect(() => {
    if (user) {
      setProposals(getProposals(user.id));
    }
  }, [user]);

  const handleDelete = (id: string) => {
    if (!user) return;
    if (confirm("Delete this proposal? / Удалить это КП?")) {
      deleteProposal(user.id, id);
      setProposals(getProposals(user.id));
    }
  };

  if (isLoading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-zinc-500">{t("loading")}</div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
              {t("dashboardTitle")}
            </h1>
            <p className="mt-1 text-sm text-zinc-500">
              {user.name} · {user.email}
            </p>
          </div>
          <Link
            href="/create"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
          >
            <Plus className="h-4 w-4" />
            {t("create")}
          </Link>
        </div>

        {proposals.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-16 text-center dark:border-zinc-700 dark:bg-zinc-900/50">
            <FileText className="mx-auto mb-4 h-12 w-12 text-zinc-300 dark:text-zinc-600" />
            <p className="mb-2 text-lg font-medium text-zinc-700 dark:text-zinc-300">
              {t("noProposals")}
            </p>
            <Link
              href="/create"
              className="mt-4 inline-flex items-center gap-2 text-indigo-600 hover:underline"
            >
              <Plus className="h-4 w-4" />
              {t("createFirst")}
            </Link>
          </div>
        ) : (
          <div className="grid gap-4">
            {proposals.map((p) => (
              <div
                key={p.id}
                className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-5 transition hover:border-indigo-200 hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex items-center gap-2">
                    <span className="rounded bg-zinc-100 px-2 py-0.5 text-xs font-medium uppercase text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                      {p.template}
                    </span>
                    <span className="text-xs text-zinc-400">
                      {p.language.toUpperCase()}
                    </span>
                  </div>
                  <h3 className="truncate font-semibold text-zinc-900 dark:text-white">
                    {p.title || "Untitled"}
                  </h3>
                  <p className="truncate text-sm text-zinc-500">
                    {p.clientName}
                    {p.clientCompany ? ` · ${p.clientCompany}` : ""} ·{" "}
                    {t("lastCreated")} {formatDate(p.createdAt, lang)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    href={`/proposal/${p.id}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    {t("open")}
                  </Link>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="rounded-lg p-2 text-zinc-400 transition hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-950/30"
                    title={t("delete")}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
