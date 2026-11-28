import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
} from "@react-pdf/renderer";
import { ProposalData } from "@/types";

// Register fonts if needed (optional, using standard for simplicity)
// For production you can add custom fonts via Font.register

const colors = {
  modern: {
    primary: "#4F46E5",
    secondary: "#818CF8",
    text: "#1F2937",
    muted: "#6B7280",
    border: "#E5E7EB",
    bg: "#F9FAFB",
  },
  classic: {
    primary: "#1E3A5F",
    secondary: "#2E5A8F",
    text: "#1A1A1A",
    muted: "#555555",
    border: "#D1D5DB",
    bg: "#FFFFFF",
  },
  minimal: {
    primary: "#111827",
    secondary: "#374151",
    text: "#111827",
    muted: "#6B7280",
    border: "#E5E7EB",
    bg: "#FFFFFF",
  },
};

function createStyles(template: keyof typeof colors) {
  const c = colors[template];
  return StyleSheet.create({
    page: {
      padding: 40,
      fontSize: 10,
      fontFamily: "Helvetica",
      color: c.text,
      backgroundColor: c.bg,
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: 30,
      paddingBottom: 15,
      borderBottomWidth: 2,
      borderBottomColor: c.primary,
    },
    companyName: {
      fontSize: 18,
      fontWeight: "bold",
      color: c.primary,
      marginBottom: 4,
    },
    companyInfo: {
      fontSize: 9,
      color: c.muted,
      lineHeight: 1.4,
    },
    docTitle: {
      fontSize: 14,
      fontWeight: "bold",
      color: c.primary,
      textAlign: "right",
    },
    docDate: {
      fontSize: 9,
      color: c.muted,
      textAlign: "right",
      marginTop: 4,
    },
    section: {
      marginBottom: 18,
    },
    sectionTitle: {
      fontSize: 11,
      fontWeight: "bold",
      color: c.primary,
      marginBottom: 8,
      textTransform: "uppercase",
      letterSpacing: 0.5,
    },
    clientBlock: {
      backgroundColor: template === "modern" ? "#EEF2FF" : "#F3F4F6",
      padding: 12,
      borderRadius: 4,
      marginBottom: 18,
    },
    label: {
      fontSize: 8,
      color: c.muted,
      marginBottom: 2,
    },
    value: {
      fontSize: 10,
      marginBottom: 4,
    },
    intro: {
      fontSize: 10,
      lineHeight: 1.5,
      marginBottom: 12,
    },
    tableHeader: {
      flexDirection: "row",
      backgroundColor: c.primary,
      color: "#FFFFFF",
      paddingVertical: 6,
      paddingHorizontal: 8,
      marginBottom: 0,
    },
    tableRow: {
      flexDirection: "row",
      borderBottomWidth: 1,
      borderBottomColor: c.border,
      paddingVertical: 8,
      paddingHorizontal: 8,
    },
    colName: { width: "35%" },
    colDesc: { width: "40%" },
    colPrice: { width: "25%", textAlign: "right" },
    tableHeaderText: {
      fontSize: 9,
      fontWeight: "bold",
      color: "#FFFFFF",
    },
    benefitItem: {
      flexDirection: "row",
      marginBottom: 4,
    },
    bullet: {
      width: 12,
      color: c.primary,
      fontWeight: "bold",
    },
    totalBlock: {
      marginTop: 12,
      padding: 12,
      backgroundColor: template === "modern" ? "#EEF2FF" : "#F9FAFB",
      borderRadius: 4,
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    totalLabel: {
      fontSize: 11,
      fontWeight: "bold",
    },
    totalValue: {
      fontSize: 14,
      fontWeight: "bold",
      color: c.primary,
    },
    termsRow: {
      flexDirection: "row",
      marginBottom: 6,
    },
    termsLabel: {
      width: "35%",
      fontSize: 9,
      color: c.muted,
    },
    termsValue: {
      width: "65%",
      fontSize: 9,
    },
    footer: {
      marginTop: 30,
      paddingTop: 15,
      borderTopWidth: 1,
      borderTopColor: c.border,
      flexDirection: "row",
      justifyContent: "space-between",
    },
    signer: {
      fontSize: 10,
    },
    signerName: {
      fontWeight: "bold",
      marginBottom: 2,
    },
    notes: {
      fontSize: 9,
      color: c.muted,
      marginTop: 12,
      fontStyle: "italic",
    },
  });
}

interface PdfProps {
  data: ProposalData;
}

export function ModernTemplate({ data }: PdfProps) {
  const styles = createStyles("modern");
  const lang = data.language;

  const labels = {
    commercialProposal: lang === "ru" ? "КОММЕРЧЕСКОЕ ПРЕДЛОЖЕНИЕ" : "COMMERCIAL PROPOSAL",
    preparedFor: lang === "ru" ? "Подготовлено для" : "Prepared for",
    services: lang === "ru" ? "Услуги / Позиции" : "Services / Items",
    name: lang === "ru" ? "Наименование" : "Name",
    description: lang === "ru" ? "Описание" : "Description",
    price: lang === "ru" ? "Стоимость" : "Price",
    benefits: lang === "ru" ? "Преимущества" : "Benefits",
    total: lang === "ru" ? "Итого" : "Total",
    timeline: lang === "ru" ? "Сроки" : "Timeline",
    payment: lang === "ru" ? "Оплата" : "Payment terms",
    valid: lang === "ru" ? "Действительно до" : "Valid until",
    notes: lang === "ru" ? "Примечания" : "Notes",
  };

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View>
            <Text style={styles.companyName}>{data.companyName}</Text>
            {data.companyAddress && <Text style={styles.companyInfo}>{data.companyAddress}</Text>}
            {data.companyPhone && <Text style={styles.companyInfo}>{data.companyPhone}</Text>}
            {data.companyEmail && <Text style={styles.companyInfo}>{data.companyEmail}</Text>}
          </View>
          <View>
            <Text style={styles.docTitle}>{labels.commercialProposal}</Text>
            <Text style={styles.docDate}>
              {new Date(data.createdAt).toLocaleDateString(lang === "ru" ? "ru-RU" : "en-US")}
            </Text>
          </View>
        </View>

        <View style={styles.clientBlock}>
          <Text style={styles.label}>{labels.preparedFor}</Text>
          <Text style={[styles.value, { fontSize: 12, fontWeight: "bold" }]}>
            {data.clientName}
            {data.clientCompany ? ` — ${data.clientCompany}` : ""}
          </Text>
          {data.clientContact && <Text style={styles.companyInfo}>{data.clientContact}</Text>}
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { fontSize: 13 }]}>{data.title}</Text>
          <Text style={styles.intro}>{data.introduction}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{labels.services}</Text>
          <View style={styles.tableHeader}>
            <Text style={[styles.tableHeaderText, styles.colName]}>{labels.name}</Text>
            <Text style={[styles.tableHeaderText, styles.colDesc]}>{labels.description}</Text>
            <Text style={[styles.tableHeaderText, styles.colPrice]}>{labels.price}</Text>
          </View>
          {data.services.map((s) => (
            <View key={s.id} style={styles.tableRow}>
              <Text style={styles.colName}>{s.name}</Text>
              <Text style={styles.colDesc}>{s.description}</Text>
              <Text style={styles.colPrice}>{s.price}</Text>
            </View>
          ))}
          <View style={styles.totalBlock}>
            <Text style={styles.totalLabel}>{labels.total}</Text>
            <Text style={styles.totalValue}>
              {data.totalPrice} {data.currency}
            </Text>
          </View>
        </View>

        {data.benefits.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{labels.benefits}</Text>
            {data.benefits.map((b, i) => (
              <View key={i} style={styles.benefitItem}>
                <Text style={styles.bullet}>•</Text>
                <Text>{b}</Text>
              </View>
            ))}
          </View>
        )}

        <View style={styles.section}>
          <View style={styles.termsRow}>
            <Text style={styles.termsLabel}>{labels.timeline}</Text>
            <Text style={styles.termsValue}>{data.timeline}</Text>
          </View>
          <View style={styles.termsRow}>
            <Text style={styles.termsLabel}>{labels.payment}</Text>
            <Text style={styles.termsValue}>{data.paymentTerms}</Text>
          </View>
          <View style={styles.termsRow}>
            <Text style={styles.termsLabel}>{labels.valid}</Text>
            <Text style={styles.termsValue}>{data.validUntil}</Text>
          </View>
        </View>

        {data.additionalNotes && (
          <Text style={styles.notes}>
            {labels.notes}: {data.additionalNotes}
          </Text>
        )}

        <View style={styles.footer}>
          <View>
            <Text style={styles.signerName}>{data.signerName}</Text>
            <Text style={styles.signer}>{data.signerPosition}</Text>
            <Text style={styles.signer}>{data.companyName}</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
}

export function ClassicTemplate({ data }: PdfProps) {
  const styles = createStyles("classic");
  const lang = data.language;

  const labels = {
    commercialProposal: lang === "ru" ? "КОММЕРЧЕСКОЕ ПРЕДЛОЖЕНИЕ" : "COMMERCIAL PROPOSAL",
    preparedFor: lang === "ru" ? "Подготовлено для" : "Prepared for",
    services: lang === "ru" ? "Перечень услуг" : "List of services",
    name: lang === "ru" ? "Наименование" : "Name",
    description: lang === "ru" ? "Описание" : "Description",
    price: lang === "ru" ? "Стоимость" : "Price",
    benefits: lang === "ru" ? "Наши преимущества" : "Our advantages",
    total: lang === "ru" ? "Итоговая стоимость" : "Total amount",
    timeline: lang === "ru" ? "Сроки выполнения" : "Timeline",
    payment: lang === "ru" ? "Условия оплаты" : "Payment terms",
    valid: lang === "ru" ? "Срок действия" : "Valid until",
    notes: lang === "ru" ? "Дополнительно" : "Additional notes",
  };

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={[styles.header, { borderBottomColor: colors.classic.primary }]}>
          <View>
            <Text style={[styles.companyName, { color: colors.classic.primary }]}>
              {data.companyName}
            </Text>
            {data.companyAddress && <Text style={styles.companyInfo}>{data.companyAddress}</Text>}
            {(data.companyPhone || data.companyEmail) && (
              <Text style={styles.companyInfo}>
                {[data.companyPhone, data.companyEmail].filter(Boolean).join(" · ")}
              </Text>
            )}
          </View>
          <View>
            <Text style={[styles.docTitle, { color: colors.classic.primary }]}>
              {labels.commercialProposal}
            </Text>
            <Text style={styles.docDate}>
              {new Date(data.createdAt).toLocaleDateString(lang === "ru" ? "ru-RU" : "en-US")}
            </Text>
          </View>
        </View>

        <View style={styles.clientBlock}>
          <Text style={styles.label}>{labels.preparedFor}</Text>
          <Text style={{ fontSize: 12, fontWeight: "bold", marginBottom: 2 }}>
            {data.clientName}
          </Text>
          {data.clientCompany && <Text style={styles.value}>{data.clientCompany}</Text>}
        </View>

        <Text style={[styles.sectionTitle, { fontSize: 12, marginBottom: 6 }]}>{data.title}</Text>
        <Text style={styles.intro}>{data.introduction}</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{labels.services}</Text>
          <View style={[styles.tableHeader, { backgroundColor: colors.classic.primary }]}>
            <Text style={[styles.tableHeaderText, styles.colName]}>{labels.name}</Text>
            <Text style={[styles.tableHeaderText, styles.colDesc]}>{labels.description}</Text>
            <Text style={[styles.tableHeaderText, styles.colPrice]}>{labels.price}</Text>
          </View>
          {data.services.map((s) => (
            <View key={s.id} style={styles.tableRow}>
              <Text style={styles.colName}>{s.name}</Text>
              <Text style={styles.colDesc}>{s.description}</Text>
              <Text style={styles.colPrice}>{s.price}</Text>
            </View>
          ))}
          <View style={[styles.totalBlock, { backgroundColor: "#F0F4F8" }]}>
            <Text style={styles.totalLabel}>{labels.total}</Text>
            <Text style={[styles.totalValue, { color: colors.classic.primary }]}>
              {data.totalPrice} {data.currency}
            </Text>
          </View>
        </View>

        {data.benefits.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{labels.benefits}</Text>
            {data.benefits.map((b, i) => (
              <View key={i} style={styles.benefitItem}>
                <Text style={[styles.bullet, { color: colors.classic.primary }]}>—</Text>
                <Text>{b}</Text>
              </View>
            ))}
          </View>
        )}

        <View style={styles.section}>
          <View style={styles.termsRow}>
            <Text style={styles.termsLabel}>{labels.timeline}:</Text>
            <Text style={styles.termsValue}>{data.timeline}</Text>
          </View>
          <View style={styles.termsRow}>
            <Text style={styles.termsLabel}>{labels.payment}:</Text>
            <Text style={styles.termsValue}>{data.paymentTerms}</Text>
          </View>
          <View style={styles.termsRow}>
            <Text style={styles.termsLabel}>{labels.valid}:</Text>
            <Text style={styles.termsValue}>{data.validUntil}</Text>
          </View>
        </View>

        {data.additionalNotes && (
          <Text style={styles.notes}>
            {labels.notes}: {data.additionalNotes}
          </Text>
        )}

        <View style={styles.footer}>
          <View>
            <Text style={styles.signerName}>{data.signerName}</Text>
            <Text style={styles.signer}>{data.signerPosition}</Text>
          </View>
          <View>
            <Text style={{ fontSize: 9, color: colors.classic.muted }}>{data.companyName}</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
}

export function MinimalTemplate({ data }: PdfProps) {
  const styles = createStyles("minimal");
  const lang = data.language;

  const labels = {
    commercialProposal: lang === "ru" ? "Коммерческое предложение" : "Commercial Proposal",
    preparedFor: lang === "ru" ? "Клиент" : "Client",
    services: lang === "ru" ? "Услуги" : "Services",
    name: lang === "ru" ? "Позиция" : "Item",
    description: lang === "ru" ? "Описание" : "Description",
    price: lang === "ru" ? "Цена" : "Price",
    benefits: lang === "ru" ? "Почему мы" : "Why us",
    total: lang === "ru" ? "Итого" : "Total",
    timeline: lang === "ru" ? "Сроки" : "Timeline",
    payment: lang === "ru" ? "Оплата" : "Payment",
    valid: lang === "ru" ? "Действует до" : "Valid until",
  };

  return (
    <Document>
      <Page size="A4" style={[styles.page, { padding: 50 }]}>
        <View style={{ marginBottom: 40 }}>
          <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 4 }}>
            {data.companyName}
          </Text>
          <Text style={{ fontSize: 9, color: colors.minimal.muted }}>
            {[data.companyAddress, data.companyPhone, data.companyEmail]
              .filter(Boolean)
              .join("  ·  ")}
          </Text>
        </View>

        <Text style={{ fontSize: 16, fontWeight: "bold", marginBottom: 6 }}>
          {labels.commercialProposal}
        </Text>
        <Text style={{ fontSize: 10, color: colors.minimal.muted, marginBottom: 20 }}>
          {new Date(data.createdAt).toLocaleDateString(lang === "ru" ? "ru-RU" : "en-US")}
        </Text>

        <View style={{ marginBottom: 20, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: colors.minimal.border }}>
          <Text style={{ fontSize: 8, color: colors.minimal.muted, marginBottom: 2 }}>
            {labels.preparedFor}
          </Text>
          <Text style={{ fontSize: 12, fontWeight: "bold" }}>
            {data.clientName}
            {data.clientCompany ? ` / ${data.clientCompany}` : ""}
          </Text>
        </View>

        <Text style={{ fontSize: 13, fontWeight: "bold", marginBottom: 8 }}>{data.title}</Text>
        <Text style={{ fontSize: 10, lineHeight: 1.5, marginBottom: 20 }}>{data.introduction}</Text>

        <Text style={{ fontSize: 10, fontWeight: "bold", marginBottom: 8, letterSpacing: 1 }}>
          {labels.services.toUpperCase()}
        </Text>

        {data.services.map((s, idx) => (
          <View
            key={s.id}
            style={{
              flexDirection: "row",
              paddingVertical: 10,
              borderBottomWidth: 1,
              borderBottomColor: colors.minimal.border,
            }}
          >
            <Text style={{ width: "5%", fontSize: 9, color: colors.minimal.muted }}>
              {idx + 1}.
            </Text>
            <View style={{ width: "70%" }}>
              <Text style={{ fontSize: 10, fontWeight: "bold", marginBottom: 2 }}>{s.name}</Text>
              <Text style={{ fontSize: 9, color: colors.minimal.muted }}>{s.description}</Text>
            </View>
            <Text style={{ width: "25%", textAlign: "right", fontSize: 10 }}>{s.price}</Text>
          </View>
        ))}

        <View
          style={{
            flexDirection: "row",
            justifyContent: "flex-end",
            marginTop: 16,
            marginBottom: 24,
          }}
        >
          <Text style={{ fontSize: 11, fontWeight: "bold", marginRight: 12 }}>{labels.total}:</Text>
          <Text style={{ fontSize: 14, fontWeight: "bold" }}>
            {data.totalPrice} {data.currency}
          </Text>
        </View>

        {data.benefits.length > 0 && (
          <View style={{ marginBottom: 20 }}>
            <Text style={{ fontSize: 10, fontWeight: "bold", marginBottom: 8, letterSpacing: 1 }}>
              {labels.benefits.toUpperCase()}
            </Text>
            {data.benefits.map((b, i) => (
              <Text key={i} style={{ fontSize: 10, marginBottom: 4 }}>
                —  {b}
              </Text>
            ))}
          </View>
        )}

        <View style={{ marginTop: 10, marginBottom: 30 }}>
          <Text style={{ fontSize: 9, marginBottom: 4 }}>
            <Text style={{ color: colors.minimal.muted }}>{labels.timeline}: </Text>
            {data.timeline}
          </Text>
          <Text style={{ fontSize: 9, marginBottom: 4 }}>
            <Text style={{ color: colors.minimal.muted }}>{labels.payment}: </Text>
            {data.paymentTerms}
          </Text>
          <Text style={{ fontSize: 9 }}>
            <Text style={{ color: colors.minimal.muted }}>{labels.valid}: </Text>
            {data.validUntil}
          </Text>
        </View>

        {data.additionalNotes && (
          <Text style={{ fontSize: 9, color: colors.minimal.muted, marginBottom: 20 }}>
            {data.additionalNotes}
          </Text>
        )}

        <View style={{ marginTop: "auto", paddingTop: 20, borderTopWidth: 1, borderTopColor: colors.minimal.border }}>
          <Text style={{ fontSize: 11, fontWeight: "bold" }}>{data.signerName}</Text>
          <Text style={{ fontSize: 9, color: colors.minimal.muted }}>{data.signerPosition}</Text>
        </View>
      </Page>
    </Document>
  );
}

export function getPdfDocument(data: ProposalData) {
  switch (data.template) {
    case "classic":
      return <ClassicTemplate data={data} />;
    case "minimal":
      return <MinimalTemplate data={data} />;
    case "modern":
    default:
      return <ModernTemplate data={data} />;
  }
}
