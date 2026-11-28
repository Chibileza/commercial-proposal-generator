"use client";

import { useState } from "react";
import { pdf } from "@react-pdf/renderer";
import { ProposalData } from "@/types";
import { getPdfDocument } from "./pdf/templates";
import { Download } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface Props {
  data: ProposalData;
  className?: string;
}

export function PdfDownloadButton({ data, className }: Props) {
  const [loading, setLoading] = useState(false);
  const { t } = useLanguage();

  const handleDownload = async () => {
    setLoading(true);
    try {
      const blob = await pdf(getPdfDocument(data)).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `proposal-${data.clientName.replace(/\s+/g, "-").toLowerCase()}-${data.id.slice(0, 6)}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("PDF generation error:", err);
      alert("Error generating PDF. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleDownload}
      disabled={loading}
      className={
        className ||
        "inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:opacity-60"
      }
    >
      <Download className="h-4 w-4" />
      {loading ? t("loading") : t("downloadPdf")}
    </button>
  );
}
