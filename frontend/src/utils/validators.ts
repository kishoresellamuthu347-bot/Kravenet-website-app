import type {
  ContactFormData,
  ContactFormErrors,
  EnquiryFormErrors,
  ProjectEnquiryFormData,
} from '../types';

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

/**
 * Validates standard Indian mobile numbers:
 * Accepts 10 digits starting with 6-9, optionally prefixed with +91, 91, or 0,
 * and tolerates spaces or hyphens (e.g., "+91 78260 92764", "9876543210").
 */
export function isValidIndianPhone(value: string): boolean {
  const cleaned = value.replace(/[\s\-()]/g, '');
  return /^(?:\+91|91|0)?[6-9]\d{9}$/.test(cleaned);
}

export function normalizeIndianPhone(value: string): string {
  const cleaned = value.replace(/[\s\-()]/g, '');
  if (cleaned.startsWith('+91') && cleaned.length === 13) return cleaned;
  if (cleaned.startsWith('91') && cleaned.length === 12) return `+${cleaned}`;
  if (cleaned.startsWith('0') && cleaned.length === 11) return `+91${cleaned.slice(1)}`;
  if (cleaned.length === 10) return `+91${cleaned}`;
  return value.trim();
}

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function validateEnquiryForm(data: ProjectEnquiryFormData): EnquiryFormErrors {
  const errors: EnquiryFormErrors = {};

  if (!data.fullName.trim()) {
    errors.fullName = 'Full name is required.';
  } else if (data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter at least 2 characters.';
  }

  if (!data.email.trim()) {
    errors.email = 'Email address is required.';
  } else if (!isValidEmail(data.email)) {
    errors.email = 'Enter a valid email address (e.g. name@gmail.com).';
  }

  if (!data.phoneNumber.trim()) {
    errors.phoneNumber = 'Phone number is required.';
  } else if (!isValidIndianPhone(data.phoneNumber)) {
    errors.phoneNumber = 'Enter a valid 10-digit Indian mobile number (e.g. +91 9876543210).';
  }

  if (data.whatsappNumber.trim() && !isValidIndianPhone(data.whatsappNumber)) {
    errors.whatsappNumber = 'Enter a valid Indian WhatsApp number or leave blank.';
  }

  if (!data.clientType) {
    errors.clientType = 'Please select your client category.';
  }

  if (!data.projectName.trim()) {
    errors.projectName = 'Project name is required.';
  } else if (data.projectName.trim().length < 3) {
    errors.projectName = 'Project name should be at least 3 characters.';
  }

  if (!data.serviceType) {
    errors.serviceType = 'Please choose the service you need.';
  }

  if (!data.projectDescription.trim()) {
    errors.projectDescription = 'Please describe your project goals.';
  } else if (data.projectDescription.trim().length < 20) {
    errors.projectDescription = 'Please provide at least 20 characters describing the project.';
  }

  if (!data.projectRequirements.trim()) {
    errors.projectRequirements = 'Please list key features or requirements.';
  } else if (data.projectRequirements.trim().length < 15) {
    errors.projectRequirements = 'Please enter at least 15 characters for requirements.';
  }

  if (!data.estimatedBudget) {
    errors.estimatedBudget = 'Please select an estimated budget range.';
  }

  if (data.expectedDeadline) {
    const selected = new Date(data.expectedDeadline);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selected < today) {
      errors.expectedDeadline = 'Expected deadline cannot be in the past.';
    }
  }

  return errors;
}

export function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  if (!data.email.trim() || !isValidEmail(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (data.phone.trim() && !isValidIndianPhone(data.phone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  }

  if (!data.subject.trim() || data.subject.trim().length < 4) {
    errors.subject = 'Please add a short subject.';
  }

  if (!data.message.trim() || data.message.trim().length < 15) {
    errors.message = 'Please write at least 15 characters in your message.';
  }

  return errors;
}

