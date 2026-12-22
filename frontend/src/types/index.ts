export type ServiceIconKey = 'globe' | 'cpu' | 'receipt' | 'shopping' | 'smartphone';

export type ClientType = 'Individual' | 'Startup' | 'Small Business' | 'Enterprise';

export type ServiceOption =
  | 'Web Pages'
  | 'Software Solution'
  | 'Billing Software'
  | 'E-Commerce Website'
  | 'Android Application'
  | 'iOS Application'
  | 'Other';

export type BudgetOption =
  | 'Below ₹10,000'
  | '₹10,000 – ₹25,000'
  | '₹25,000 – ₹50,000'
  | '₹50,000 – ₹1,00,000'
  | 'Above ₹1,00,000'
  | 'Not Decided';

export interface ServiceBuildStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceToolDetail {
  name: string;
  role: string;
  purpose: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  enquiryValue: ServiceOption;
  shortTagline: string;
  description: string;
  detailedOverview: string;
  image: string;
  imageAlt: string;
  icon: ServiceIconKey;
  features: string[];
  technologies: string[];
  idealFor: string;
  estimatedTimeline: string;
  buildSteps: ServiceBuildStep[];
  toolStack: ServiceToolDetail[];
  accentGradient: string;
}

export type ProjectCategory =
  | 'All'
  | 'Web Pages'
  | 'Software Solutions'
  | 'Billing Software'
  | 'E-Commerce'
  | 'Mobile Apps';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  techStack: string[];
  highlights: string[];
  accentColor: string;
  mockupLabel: string;
  isDemo: true;
}

export interface ClientCommitmentItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  highlight: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ProjectEnquiryFormData {
  fullName: string;
  companyName: string;
  email: string;
  phoneNumber: string;
  whatsappNumber: string;
  clientType: ClientType | '';
  projectName: string;
  serviceType: ServiceOption | '';
  projectDescription: string;
  projectRequirements: string;
  estimatedBudget: BudgetOption | '';
  expectedDeadline: string;
  additionalInformation: string;
  websiteHoneypot: string;
}

export type EnquiryFormErrors = Partial<Record<keyof ProjectEnquiryFormData, string>>;

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

export type EnquiryStatus =
  | 'New'
  | 'Contacted'
  | 'In Progress'
  | 'Completed'
  | 'Rejected';

export interface EnquiryRecord {
  id: string;
  full_name: string;
  company_name: string | null;
  email: string;
  phone_number: string;
  whatsapp_number: string | null;
  client_type: ClientType;
  project_name: string;
  service_type: ServiceOption;
  project_description: string;
  project_requirements: string;
  estimated_budget: BudgetOption;
  expected_deadline: string | null;
  additional_information: string | null;
  enquiry_status: EnquiryStatus;
  created_at: string;
  updated_at: string;
}

export interface EnquiryStats {
  total: number;
  new: number;
  contacted: number;
  in_progress: number;
  completed: number;
  rejected: number;
}

export interface EnquiryListResponse {
  success: boolean;
  stats: EnquiryStats;
  total_filtered: number;
  items: EnquiryRecord[];
}

export interface AdminLoginResponse {
  success: boolean;
  access_token: string;
  token_type: string;
  expires_in_minutes: number;
  admin_email: string;
}