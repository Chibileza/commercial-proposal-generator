"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { Header } from "@/components/Header";
import { getProposal } from "@/lib/proposals";
import { ProposalData } from "@/types";
import { PdfDownloadButton } from "@/components/PdfDownloadButton";
import { ArrowLeft, FileText, Pencil } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default function ProposalPage() {
  const { user, isLoading } = useAuth();
  const { t, lang } = useLanguage();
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
      if (p) {
        setProposal(p);
      } else {
        setNotFound(true);
      }
    }
  }, [user, id]);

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
        <main className="flex flex-1 flex-col items-center justify-center px-4">
          <p className="mb-4 text-zinc-500">Proposal not found</p>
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
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
          >
            <ArrowLeft className="h-4 w-4" />
            {t("back")}
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/edit/${proposal.id}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <Pencil className="h-4 w-4" />
              {t("edit")}
            </Link>
            <PdfDownloadButton data={proposal} />
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          {/* Preview header */}
          <div className="border-b border-zinc-200 bg-zinc-50 px-6 py-4 dark:border-zinc-800 dark:bg-zinc-900/80">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <h1 className="font-semibold text-zinc-900 dark:text-white">
                  {proposal.title}
                </h1>
                <p className="text-sm text-zinc-500">
                  {proposal.template} · {proposal.language.toUpperCase()} ·{" "}
                  {formatDate(proposal.createdAt, lang)}
                </p>
              </div>
            </div>
          </div>

          {/* Content preview */}
          <div className="space-y-6 p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium uppercase text-zinc-400">Company</p>
                <p className="font-medium">{proposal.companyName}</p>
                {proposal.companyEmail && (
                  <p className="text-sm text-zinc-500">{proposal.companyEmail}</p>
                )}
              </div>
              <div>
                <p className="text-xs font-medium uppercase text-zinc-400">Client</p>
                <p className="font-medium">{proposal.clientName}</p>
                {proposal.clientCompany && (
                  <p className="text-sm text-zinc-500">{proposal.clientCompany}</p>
                )}
              </div>
            </div>

            {proposal.introduction && (
              <div>
                <p className="mb-1 text-xs font-medium uppercase text-zinc-400">
                  Introduction
                </p>
                <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {proposal.introduction}
                </p>
              </div>
            )}

            {proposal.services.length > 0 && (
              <div>
                <p className="mb-2 text-xs font-medium uppercase text-zinc-400">
                  Services
                </p>
                <div className="overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-700">
                  <table className="w-full text-sm">
                    <thead className="bg-zinc-50 dark:bg-zinc-800">
                      <tr>
                        <th className="px-3 py-2 text-left font-medium">Name</th>
                        <th className="px-3 py-2 text-left font-medium">Description</th>
                        <th className="px-3 py-2 text-right font-medium">Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {proposal.services.map((s) => (
                        <tr key={s.id} className="border-t border-zinc-200 dark:border-zinc-700">
                          <td className="px-3 py-2">{s.name}</td>
                          <td className="px-3 py-2 text-zinc-500">{s.description}</td>
                          <td className="px-3 py-2 text-right">{s.price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-3 flex justify-end">
                  <p className="text-lg font-bold">
                    {proposal.totalPrice} {proposal.currency}
                  </p>
                </div>
              </div>
            )}

            {proposal.benefits.length > 0 && (
              <div>
                <p className="mb-2 text-xs font-medium uppercase text-zinc-400">
                  Benefits
                </p>
                <ul className="list-inside list-disc space-y-1 text-sm text-zinc-700 dark:text-zinc-300">
                  {proposal.benefits.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="grid gap-3 rounded-lg bg-zinc-50 p-4 text-sm dark:bg-zinc-800/50 sm:grid-cols-3">
              <div>
                <p className="text-xs text-zinc-400">Timeline</p>
                <p>{proposal.timeline || "—"}</p>
              </div>
              <div>
                <p className="text-xs text-zinc-400">Payment</p>
                <p>{proposal.paymentTerms || "—"}</p>
              </div>
              <div>
                <p className="text-xs text-zinc-400">Valid until</p>
                <p>{proposal.validUntil || "—"}</p>
              </div>
            </div>

            {(proposal.signerName || proposal.signerPosition) && (
              <div className="border-t border-zinc-200 pt-4 dark:border-zinc-700">
                <p className="font-medium">{proposal.signerName}</p>
                <p className="text-sm text-zinc-500">{proposal.signerPosition}</p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 flex justify-center">
          <PdfDownloadButton data={proposal} />
        </div>
      </main>
    </div>
  );
}
