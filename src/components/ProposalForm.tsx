"use client";

import { useState } from "react";
import { ProposalData, ServiceItem, TemplateId, Language } from "@/types";
import { useLanguage } from "@/contexts/LanguageContext";
import { generateId } from "@/lib/utils";
import { getDemoProposal } from "@/lib/demoData";
import { Plus, Trash2, Sparkles } from "lucide-react";

interface Props {
  initial?: Partial<ProposalData>;
  onSubmit: (data: ProposalData) => void;
  onCancel?: () => void;
}

const defaultServices = (): ServiceItem[] => [
  { id: generateId(), name: "", description: "", price: "" },
];

export function ProposalForm({ initial, onSubmit, onCancel }: Props) {
  const { t, lang } = useLanguage();

  const [template, setTemplate] = useState<TemplateId>(initial?.template || "modern");
  const [companyName, setCompanyName] = useState(initial?.companyName || "");
  const [companyAddress, setCompanyAddress] = useState(initial?.companyAddress || "");
  const [companyPhone, setCompanyPhone] = useState(initial?.companyPhone || "");
  const [companyEmail, setCompanyEmail] = useState(initial?.companyEmail || "");
  const [clientName, setClientName] = useState(initial?.clientName || "");
  const [clientCompany, setClientCompany] = useState(initial?.clientCompany || "");
  const [clientContact, setClientContact] = useState(initial?.clientContact || "");
  const [title, setTitle] = useState(initial?.title || "");
  const [introduction, setIntroduction] = useState(initial?.introduction || "");
  const [services, setServices] = useState<ServiceItem[]>(
    initial?.services?.length ? initial.services : defaultServices()
  );
  const [benefits, setBenefits] = useState<string[]>(
    initial?.benefits?.length ? initial.benefits : [""]
  );
  const [totalPrice, setTotalPrice] = useState(initial?.totalPrice || "");
  const [currency, setCurrency] = useState(initial?.currency || (lang === "ru" ? "₽" : "$"));
  const [timeline, setTimeline] = useState(initial?.timeline || "");
  const [paymentTerms, setPaymentTerms] = useState(initial?.paymentTerms || "");
  const [validUntil, setValidUntil] = useState(initial?.validUntil || "");
  const [additionalNotes, setAdditionalNotes] = useState(initial?.additionalNotes || "");
  const [signerName, setSignerName] = useState(initial?.signerName || "");
  const [signerPosition, setSignerPosition] = useState(initial?.signerPosition || "");

  const fillDemo = () => {
    const demo = getDemoProposal(lang as Language);
    setTemplate(demo.template || "modern");
    setCompanyName(demo.companyName || "");
    setCompanyAddress(demo.companyAddress || "");
    setCompanyPhone(demo.companyPhone || "");
    setCompanyEmail(demo.companyEmail || "");
    setClientName(demo.clientName || "");
    setClientCompany(demo.clientCompany || "");
    setClientContact(demo.clientContact || "");
    setTitle(demo.title || "");
    setIntroduction(demo.introduction || "");
    setServices(demo.services?.length ? demo.services : defaultServices());
    setBenefits(demo.benefits?.length ? demo.benefits : [""]);
    setTotalPrice(demo.totalPrice || "");
    setCurrency(demo.currency || (lang === "ru" ? "₽" : "$"));
    setTimeline(demo.timeline || "");
    setPaymentTerms(demo.paymentTerms || "");
    setValidUntil(demo.validUntil || "");
    setAdditionalNotes(demo.additionalNotes || "");
    setSignerName(demo.signerName || "");
    setSignerPosition(demo.signerPosition || "");
  };

  const updateService = (id: string, field: keyof ServiceItem, value: string) => {
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  };

  const addService = () => {
    setServices((prev) => [...prev, { id: generateId(), name: "", description: "", price: "" }]);
  };

  const removeService = (id: string) => {
    if (services.length <= 1) return;
    setServices((prev) => prev.filter((s) => s.id !== id));
  };

  const updateBenefit = (index: number, value: string) => {
    setBenefits((prev) => prev.map((b, i) => (i === index ? value : b)));
  };

  const addBenefit = () => setBenefits((prev) => [...prev, ""]);
  const removeBenefit = (index: number) => {
    if (benefits.length <= 1) return;
    setBenefits((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !clientName.trim() || !title.trim()) {
      alert(t("required"));
      return;
    }

    const data: ProposalData = {
      id: initial?.id || generateId(),
      createdAt: initial?.createdAt || new Date().toISOString(),
      language: lang as Language,
      template,
      companyName: companyName.trim(),
      companyAddress: companyAddress.trim() || undefined,
      companyPhone: companyPhone.trim() || undefined,
      companyEmail: companyEmail.trim() || undefined,
      clientName: clientName.trim(),
      clientCompany: clientCompany.trim() || undefined,
      clientContact: clientContact.trim() || undefined,
      title: title.trim(),
      introduction: introduction.trim(),
      services: services.filter((s) => s.name.trim()),
      benefits: benefits.filter((b) => b.trim()),
      totalPrice: totalPrice.trim(),
      currency,
      timeline: timeline.trim(),
      paymentTerms: paymentTerms.trim(),
      validUntil: validUntil.trim(),
      additionalNotes: additionalNotes.trim() || undefined,
      signerName: signerName.trim(),
      signerPosition: signerPosition.trim(),
    };

    onSubmit(data);
  };

  const inputClass =
    "w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white";
  const labelClass = "mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300";

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Demo fill */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={fillDemo}
          className="inline-flex items-center gap-2 rounded-lg border border-dashed border-indigo-300 bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700 transition hover:bg-indigo-100 dark:border-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300 dark:hover:bg-indigo-950/60"
        >
          <Sparkles className="h-4 w-4" />
          {lang === "ru" ? "Заполнить демо-данными" : "Fill with demo data"}
        </button>
      </div>

      {/* Template selection */}
      <div>
        <label className={labelClass}>{t("template")}</label>
        <div className="grid grid-cols-3 gap-3">
          {(["modern", "classic", "minimal"] as TemplateId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setTemplate(id)}
              className={`rounded-xl border-2 p-4 text-left transition ${
                template === id
                  ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-950/40"
                  : "border-zinc-200 hover:border-zinc-300 dark:border-zinc-700"
              }`}
            >
              <div className="mb-1 text-sm font-semibold capitalize">
                {id === "modern" ? t("templateModern") : id === "classic" ? t("templateClassic") : t("templateMinimal")}
              </div>
              <div className="text-xs text-zinc-500">
                {id === "modern" && "Indigo accent, modern cards"}
                {id === "classic" && "Navy, traditional business"}
                {id === "minimal" && "Clean, typography focused"}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Company */}
      <section className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50">
        <h3 className="mb-4 text-base font-semibold text-zinc-900 dark:text-white">
          {t("sectionCompany")}
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={labelClass}>{t("companyName")} *</label>
            <input className={inputClass} value={companyName} onChange={(e) => setCompanyName(e.target.value)} required />
          </div>
          <div>
            <label className={labelClass}>{t("companyAddress")}</label>
            <input className={inputClass} value={companyAddress} onChange={(e) => setCompanyAddress(e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>{t("companyPhone")}</label>
            <input className={inputClass} value={companyPhone} onChange={(e) => setCompanyPhone(e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>{t("companyEmail")}</label>
            <input type="email" className={inputClass} value={companyEmail} onChange={(e) => setCompanyEmail(e.target.value)} />
          </div>
        </div>
      </section>

      {/* Client */}
      <section className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50">
        <h3 className="mb-4 text-base font-semibold text-zinc-900 dark:text-white">
          {t("sectionClient")}
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>{t("clientName")} *</label>
            <input className={inputClass} value={clientName} onChange={(e) => setClientName(e.target.value)} required />
          </div>
          <div>
            <label className={labelClass}>{t("clientCompany")}</label>
            <input className={inputClass} value={clientCompany} onChange={(e) => setClientCompany(e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>Contact / Email</label>
            <input className={inputClass} value={clientContact} onChange={(e) => setClientContact(e.target.value)} />
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50">
        <h3 className="mb-4 text-base font-semibold text-zinc-900 dark:text-white">
          {t("sectionContent")}
        </h3>
        <div className="space-y-4">
          <div>
            <label className={labelClass}>{t("proposalTitle")} *</label>
            <input className={inputClass} value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>
          <div>
            <label className={labelClass}>{t("introduction")}</label>
            <textarea
              className={inputClass + " min-h-[100px]"}
              value={introduction}
              onChange={(e) => setIntroduction(e.target.value)}
              rows={4}
            />
          </div>

          {/* Services */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className={labelClass}>{t("services")}</label>
              <button type="button" onClick={addService} className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-700">
                <Plus className="h-4 w-4" /> {t("addService")}
              </button>
            </div>
            <div className="space-y-3">
              {services.map((s) => (
                <div key={s.id} className="grid gap-2 rounded-lg border border-zinc-200 p-3 dark:border-zinc-700 sm:grid-cols-12">
                  <input
                    placeholder={t("serviceName")}
                    className={inputClass + " sm:col-span-3"}
                    value={s.name}
                    onChange={(e) => updateService(s.id, "name", e.target.value)}
                  />
                  <input
                    placeholder={t("serviceDesc")}
                    className={inputClass + " sm:col-span-5"}
                    value={s.description}
                    onChange={(e) => updateService(s.id, "description", e.target.value)}
                  />
                  <input
                    placeholder={t("servicePrice")}
                    className={inputClass + " sm:col-span-3"}
                    value={s.price}
                    onChange={(e) => updateService(s.id, "price", e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => removeService(s.id)}
                    className="flex items-center justify-center text-zinc-400 hover:text-red-500 sm:col-span-1"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className={labelClass}>{t("benefits")}</label>
              <button type="button" onClick={addBenefit} className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-700">
                <Plus className="h-4 w-4" /> {t("addBenefit")}
              </button>
            </div>
            <div className="space-y-2">
              {benefits.map((b, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    className={inputClass}
                    value={b}
                    onChange={(e) => updateBenefit(i, e.target.value)}
                    placeholder={`${t("benefits")} ${i + 1}`}
                  />
                  <button type="button" onClick={() => removeBenefit(i)} className="text-zinc-400 hover:text-red-500">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Terms */}
      <section className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50">
        <h3 className="mb-4 text-base font-semibold text-zinc-900 dark:text-white">
          {t("sectionTerms")}
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>{t("totalPrice")}</label>
            <div className="flex gap-2">
              <input className={inputClass} value={totalPrice} onChange={(e) => setTotalPrice(e.target.value)} />
              <input
                className={inputClass + " w-20"}
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                placeholder="₽ / $"
              />
            </div>
          </div>
          <div>
            <label className={labelClass}>{t("timeline")}</label>
            <input className={inputClass} value={timeline} onChange={(e) => setTimeline(e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>{t("paymentTerms")}</label>
            <input className={inputClass} value={paymentTerms} onChange={(e) => setPaymentTerms(e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>{t("validUntil")}</label>
            <input className={inputClass} value={validUntil} onChange={(e) => setValidUntil(e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>{t("additionalNotes")}</label>
            <textarea
              className={inputClass}
              value={additionalNotes}
              onChange={(e) => setAdditionalNotes(e.target.value)}
              rows={2}
            />
          </div>
          <div>
            <label className={labelClass}>{t("signerName")}</label>
            <input className={inputClass} value={signerName} onChange={(e) => setSignerName(e.target.value)} />
          </div>
          <div>
            <label className={labelClass}>{t("signerPosition")}</label>
            <input className={inputClass} value={signerPosition} onChange={(e) => setSignerPosition(e.target.value)} />
          </div>
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          {t("generate")}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-zinc-300 px-6 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            {t("cancel")}
          </button>
        )}
      </div>
    </form>
  );
}
