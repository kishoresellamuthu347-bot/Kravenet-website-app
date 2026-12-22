import type { ProjectEnquiryFormData } from '../types';
import { normalizeIndianPhone } from '../utils/validators';
import { apiRequest } from './apiClient';

export interface EnquirySubmissionResult {
  enquiryId: string;
  enquiryStatus: string;
  message: string;
  createdAt: string;
}

interface BackendEnquiryCreateResponse {
  success: boolean;
  enquiry_id: string;
  enquiry_status: string;
  message: string;
  created_at: string;
}

/**
 * Sends validated Project Enquiry Form data to the FastAPI backend
 * (`POST /api/enquiries`), which stores it in Supabase PostgreSQL.
 */
export async function submitProjectEnquiry(
  payload: ProjectEnquiryFormData,
): Promise<EnquirySubmissionResult> {
  if (payload.websiteHoneypot.trim() !== '') {
    throw new Error('Submission blocked by spam protection.');
  }

  const requestBody = {
    full_name: payload.fullName.trim(),
    company_name: payload.companyName.trim() || null,
    email: payload.email.trim(),
    phone_number: normalizeIndianPhone(payload.phoneNumber),
    whatsapp_number: payload.whatsappNumber.trim()
      ? normalizeIndianPhone(payload.whatsappNumber)
      : null,
    client_type: payload.clientType,
    project_name: payload.projectName.trim(),
    service_type: payload.serviceType,
    project_description: payload.projectDescription.trim(),
    project_requirements: payload.projectRequirements.trim(),
    estimated_budget: payload.estimatedBudget,
    expected_deadline: payload.expectedDeadline || null,
    additional_information: payload.additionalInformation.trim() || null,
    website_honeypot: payload.websiteHoneypot,
  };

  const data = await apiRequest<BackendEnquiryCreateResponse>('/api/enquiries', {
    method: 'POST',
    body: requestBody,
  });

  return {
    enquiryId: data.enquiry_id,
    enquiryStatus: data.enquiry_status,
    message: data.message,
    createdAt: data.created_at,
  };
}

/**
 * Silently pings the backend health endpoint so free-tier hosting (Render)
 * wakes up while the client fills out the enquiry form.
 */
export function wakeUpBackend(): void {
  apiRequest<{ status: string }>('/api/health').catch(() => undefined);
}
