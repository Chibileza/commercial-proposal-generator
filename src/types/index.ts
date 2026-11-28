export type Language = "ru" | "en";

export type TemplateId = "modern" | "classic" | "minimal";

export interface ProposalData {
  id: string;
  createdAt: string;
  language: Language;
  template: TemplateId;
  // Company / sender
  companyName: string;
  companyLogo?: string;
  companyAddress?: string;
  companyPhone?: string;
  companyEmail?: string;
  // Client
  clientName: string;
  clientCompany?: string;
  clientContact?: string;
  // Proposal content
  title: string;
  introduction: string;
  services: ServiceItem[];
  benefits: string[];
  totalPrice: string;
  currency: string;
  timeline: string;
  paymentTerms: string;
  validUntil: string;
  additionalNotes?: string;
  // Footer
  signerName: string;
  signerPosition: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  price: string;
  quantity?: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, name: string) => Promise<boolean>;
  logout: () => void;
}
