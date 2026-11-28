"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { Header } from "@/components/Header";
import { ProposalForm } from "@/components/ProposalForm";
import { saveProposal } from "@/lib/proposals";
import { ProposalData } from "@/types";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function CreatePage() {
  const { user, isLoading } = useAuth();
  const { t } = useLanguage();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/login");
    }
  }, [user, isLoading, router]);

  const handleSubmit = (data: ProposalData) => {
    if (!user) return;
    saveProposal(user.id, data);
    router.push(`/proposal/${data.id}`);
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
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:px-6">
        <Link
          href="/dashboard"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("back")}
        </Link>
        <h1 className="mb-8 text-2xl font-bold text-zinc-900 dark:text-white">
          {t("formTitle")}
        </h1>
        <ProposalForm onSubmit={handleSubmit} onCancel={() => router.push("/dashboard")} />
      </main>
    </div>
  );
}
