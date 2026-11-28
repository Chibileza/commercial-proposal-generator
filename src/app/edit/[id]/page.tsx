"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { Header } from "@/components/Header";
import { ProposalForm } from "@/components/ProposalForm";
import { getProposal, saveProposal } from "@/lib/proposals";
import { ProposalData } from "@/types";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function EditPage() {
  const { user, isLoading } = useAuth();
  const { t } = useLanguage();
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [proposal, setProposal] = useState<ProposalData | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/login");
    }
  }, [user, isLoading, router]);

  useEffect(() => {
    if (user && id) {
      const p = getProposal(user.id, id);
      if (p) setProposal(p);
      else setNotFound(true);
    }
  }, [user, id]);

  const handleSubmit = (data: ProposalData) => {
    if (!user) return;
    saveProposal(user.id, { ...data, id: proposal!.id, createdAt: proposal!.createdAt });
    router.push(`/proposal/${data.id}`);
  };

  if (isLoading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-zinc-500">{t("loading")}</div>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex flex-1 flex-col items-center justify-center">
          <p className="mb-4 text-zinc-500">Not found</p>
          <Link href="/dashboard" className="text-indigo-600 hover:underline">
            {t("back")}
          </Link>
        </main>
      </div>
    );
  }

  if (!proposal) {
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
          href={`/proposal/${id}`}
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("back")}
        </Link>
        <h1 className="mb-8 text-2xl font-bold text-zinc-900 dark:text-white">
          {t("edit")} — {proposal.title}
        </h1>
        <ProposalForm
          initial={proposal}
          onSubmit={handleSubmit}
          onCancel={() => router.push(`/proposal/${id}`)}
        />
      </main>
    </div>
  );
}
