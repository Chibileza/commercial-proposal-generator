import { ProposalData, Language } from "@/types";
import { generateId } from "./utils";

export function getDemoProposal(lang: Language): Partial<ProposalData> {
  if (lang === "ru") {
    return {
      template: "modern",
      companyName: "Агентство «Цифра»",
      companyAddress: "Москва, ул. Тверская, 12",
      companyPhone: "+7 (495) 123-45-67",
      companyEmail: "hello@cifra.agency",
      clientName: "Иван Петров",
      clientCompany: "ООО «ТехноСтрой»",
      clientContact: "ivan@technostroy.ru",
      title: "Коммерческое предложение на разработку корпоративного сайта",
      introduction:
        "Благодарим за интерес к нашим услугам. Мы подготовили для вас индивидуальное предложение по разработке современного корпоративного сайта с адаптивным дизайном, системой управления контентом и интеграцией с CRM.",
      services: [
        {
          id: generateId(),
          name: "Дизайн и прототипирование",
          description: "UI/UX дизайн, адаптивная вёрстка, 3 концепции",
          price: "85 000 ₽",
        },
        {
          id: generateId(),
          name: "Frontend-разработка",
          description: "Next.js, TypeScript, анимации, SEO-оптимизация",
          price: "120 000 ₽",
        },
        {
          id: generateId(),
          name: "Backend и CMS",
          description: "Админ-панель, API, интеграции",
          price: "95 000 ₽",
        },
        {
          id: generateId(),
          name: "Запуск и поддержка (3 мес.)",
          description: "Деплой, обучение, техническая поддержка",
          price: "45 000 ₽",
        },
      ],
      benefits: [
        "Опыт более 50 реализованных проектов",
        "Гарантия на код 12 месяцев",
        "Еженедельные демо-показы прогресса",
        "Передача исходного кода и документации",
      ],
      totalPrice: "345 000",
      currency: "₽",
      timeline: "6–8 недель",
      paymentTerms: "40% предоплата, 40% после утверждения дизайна, 20% при сдаче",
      validUntil: "30 дней с даты предложения",
      additionalNotes: "В стоимость не входят фотосессии и написание текстов (можно добавить отдельно).",
      signerName: "Алексей Смирнов",
      signerPosition: "Директор по развитию",
    };
  }

  // English
  return {
    template: "modern",
    companyName: "Digital Agency «Nova»",
    companyAddress: "123 Market Street, San Francisco, CA",
    companyPhone: "+1 (415) 555-0199",
    companyEmail: "hello@nova.agency",
    clientName: "John Smith",
    clientCompany: "TechBuild Inc.",
    clientContact: "john@techbuild.com",
    title: "Commercial Proposal for Corporate Website Development",
    introduction:
      "Thank you for your interest in our services. We have prepared a tailored proposal for the development of a modern corporate website with responsive design, a content management system, and CRM integration.",
    services: [
      {
        id: generateId(),
        name: "Design & Prototyping",
        description: "UI/UX design, responsive layouts, 3 concepts",
        price: "$2,800",
      },
      {
        id: generateId(),
        name: "Frontend Development",
        description: "Next.js, TypeScript, animations, SEO optimization",
        price: "$4,200",
      },
      {
        id: generateId(),
        name: "Backend & CMS",
        description: "Admin panel, API, third-party integrations",
        price: "$3,500",
      },
      {
        id: generateId(),
        name: "Launch & Support (3 months)",
        description: "Deployment, training, technical support",
        price: "$1,500",
      },
    ],
    benefits: [
      "50+ successfully delivered projects",
      "12-month code warranty",
      "Weekly progress demos",
      "Full source code and documentation handover",
    ],
    totalPrice: "12,000",
    currency: "$",
    timeline: "6–8 weeks",
    paymentTerms: "40% upfront, 40% after design approval, 20% on delivery",
    validUntil: "30 days from proposal date",
    additionalNotes: "Photography and copywriting are not included (can be added separately).",
    signerName: "Alex Johnson",
    signerPosition: "Head of Growth",
  };
}
