import type {
    AdminLoginResponse,
    ClientType,
    EnquiryListResponse,
    EnquiryRecord,
    EnquiryStatus,
    ServiceOption,
} from '../types';
import { apiRequest } from './apiClient';

const TOKEN_STORAGE_KEY = 'kravenet_admin_token';
const EMAIL_STORAGE_KEY = 'kravenet_admin_email';

export const ENQUIRY_STATUS_OPTIONS: EnquiryStatus[] = [
    'New',
    'Contacted',
    'In Progress',
    'Completed',
    'Rejected',
];

export function saveAdminSession(token: string, email: string): void {
    sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
    sessionStorage.setItem(EMAIL_STORAGE_KEY, email);
}

export function getAdminToken(): string | null {
    return sessionStorage.getItem(TOKEN_STORAGE_KEY);
}

export function getAdminEmail(): string | null {
    return sessionStorage.getItem(EMAIL_STORAGE_KEY);
}

export function clearAdminSession(): void {
    sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    sessionStorage.removeItem(EMAIL_STORAGE_KEY);
}

export async function adminLogin(
    email: string,
    password: string,
): Promise<AdminLoginResponse> {
    return apiRequest<AdminLoginResponse>('/api/admin/login', {
        method: 'POST',
        body: { email: email.trim(), password },
    });
}

export async function verifyAdminSession(
    token: string,
): Promise<{ email: string; role: string }> {
    return apiRequest<{ email: string; role: string }>('/api/admin/me', {
        method: 'GET',
        token,
    });
}

export interface AdminEnquiryFilters {
    search?: string;
    serviceType?: ServiceOption | '';
    clientType?: ClientType | '';
    enquiryStatus?: EnquiryStatus | '';
}

export async function fetchAdminEnquiries(
    token: string,
    filters: AdminEnquiryFilters = {},
): Promise<EnquiryListResponse> {
    const params = new URLSearchParams();
    if (filters.search?.trim()) params.set('search', filters.search.trim());
    if (filters.serviceType) params.set('service_type', filters.serviceType);
    if (filters.clientType) params.set('client_type', filters.clientType);
    if (filters.enquiryStatus) params.set('enquiry_status', filters.enquiryStatus);

    const query = params.toString();
    const path = query ? `/api/admin/enquiries?${query}` : '/api/admin/enquiries';

    return apiRequest<EnquiryListResponse>(path, {
        method: 'GET',
        token,
    });
}

export async function updateEnquiryStatus(
    token: string,
    enquiryId: string,
    enquiryStatus: EnquiryStatus,
): Promise<{ success: boolean; message: string; enquiry: EnquiryRecord }> {
    return apiRequest(`/api/admin/enquiries/${enquiryId}/status`, {
        method: 'PATCH',
        token,
        body: { enquiry_status: enquiryStatus },
    });
}

export async function deleteAdminEnquiry(
    token: string,
    enquiryId: string,
): Promise<{ success: boolean; message: string }> {
    return apiRequest(`/api/admin/enquiries/${enquiryId}`, {
        method: 'DELETE',
        token,
    });
}