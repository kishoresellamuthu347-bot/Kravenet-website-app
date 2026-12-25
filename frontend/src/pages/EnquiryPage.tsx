import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Briefcase,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  PhoneCall,
  Send,
  ShieldCheck,
  User,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  PageTransition,
  ScrollReveal,
  SectionHeader,
} from '../components/MotionPrimitives';
import {
  BUDGET_OPTIONS,
  CLIENT_TYPE_OPTIONS,
  COMPANY_INFO,
  SERVICE_OPTIONS,
} from '../data/kravenetData';
import { ApiError } from '../services/apiClient';
import {
  submitProjectEnquiry,
  wakeUpBackend,
  type EnquirySubmissionResult,
} from '../services/enquiryService';
import type {
  BudgetOption,
  ClientType,
  EnquiryFormErrors,
  ProjectEnquiryFormData,
  ServiceOption,
} from '../types';
import { validateEnquiryForm } from '../utils/validators';

const INITIAL_FORM_DATA: ProjectEnquiryFormData = {
  fullName: '',
  companyName: '',
  email: '',
  phoneNumber: '',
  whatsappNumber: '',
  clientType: '',
  projectName: '',
  serviceType: '',
  projectDescription: '',
  projectRequirements: '',
  estimatedBudget: '',
  expectedDeadline: '',
  additionalInformation: '',
  websiteHoneypot: '',
};

const TODAY_ISO = new Date().toISOString().split('T')[0];

const BACKEND_FIELD_MAP: Record<string, keyof ProjectEnquiryFormData> = {
  full_name: 'fullName',
  company_name: 'companyName',
  email: 'email',
  phone_number: 'phoneNumber',
  whatsapp_number: 'whatsappNumber',
  client_type: 'clientType',
  project_name: 'projectName',
  service_type: 'serviceType',
  project_description: 'projectDescription',
  project_requirements: 'projectRequirements',
  estimated_budget: 'estimatedBudget',
  expected_deadline: 'expectedDeadline',
  additional_information: 'additionalInformation',
};

const INPUT_CLASS =
  'w-full rounded-xl border border-[rgba(148,163,184,0.18)] bg-navy-950/85 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition focus:border-[#22D3EE] focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/20';

export default function EnquiryPage() {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState<ProjectEnquiryFormData>(() => {
    const prefilledService = searchParams.get('service') as ServiceOption | null;
    if (prefilledService && SERVICE_OPTIONS.includes(prefilledService)) {
      return { ...INITIAL_FORM_DATA, serviceType: prefilledService };
    }
    return INITIAL_FORM_DATA;
  });
  const [sameAsPhone, setSameAsPhone] = useState(false);
  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submissionResult, setSubmissionResult] =
    useState<EnquirySubmissionResult | null>(null);

  const lastSubmittedHashRef = useRef<string | null>(null);

  useEffect(() => {
    wakeUpBackend();
  }, []);

  function updateField<K extends keyof ProjectEnquiryFormData>(
    field: K,
    value: ProjectEnquiryFormData[K],
  ) {
    setFormData((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'phoneNumber' && sameAsPhone) {
        next.whatsappNumber = value as string;
      }
      return next;
    });
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (field === 'phoneNumber' && sameAsPhone && errors.whatsappNumber) {
      setErrors((prev) => ({ ...prev, whatsappNumber: undefined }));
    }
    if (submitError) setSubmitError(null);
  }

  function handleSameAsPhoneToggle(checked: boolean) {
    setSameAsPhone(checked);
    if (checked) {
      setFormData((prev) => ({ ...prev, whatsappNumber: prev.phoneNumber }));
      setErrors((prev) => ({ ...prev, whatsappNumber: undefined }));
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validateEnquiryForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitError('Please fix the highlighted fields before submitting.');
      return;
    }

    // Prevent accidental duplicate submission with identical data
    const submissionSignature = JSON.stringify({
      email: formData.email.trim().toLowerCase(),
      projectName: formData.projectName.trim().toLowerCase(),
      serviceType: formData.serviceType,
    });
    if (lastSubmittedHashRef.current === submissionSignature) {
      setSubmitError(
        'This project enquiry was already submitted. Modify the project name or details to send a new enquiry.',
      );
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const result = await submitProjectEnquiry(formData);
      lastSubmittedHashRef.current = submissionSignature;
      setSubmissionResult(result);
      setFormData(INITIAL_FORM_DATA);
      setSameAsPhone(false);
      setErrors({});
    } catch (err) {
      if (err instanceof ApiError && err.details.length > 0) {
        const mappedErrors: EnquiryFormErrors = {};
        for (const item of err.details) {
          const frontendKey = BACKEND_FIELD_MAP[item.field];
          if (frontendKey) {
            mappedErrors[frontendKey] = item.message;
          }
        }
        setErrors((prev) => ({ ...prev, ...mappedErrors }));
      }
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to submit your enquiry right now. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <PageTransition>
      <section className="pb-20 pt-14 sm:pt-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Project Enquiry"
            title="Tell us about"
            highlight="your project"
            subtitle="Complete the two-step project brief below. Fields marked with * are required so our engineering team can prepare an accurate proposal."
          />

          <ScrollReveal className="mt-10">
            {/* Step Progress & Direct Assistance Strip */}
            <div className="mb-6 grid gap-3 sm:grid-cols-2">
              <div className="glass-card flex items-center gap-3 rounded-2xl border border-[rgba(148,163,184,0.18)] px-4 py-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#3B82F6]/20 font-mono text-xs font-bold text-[#F8FAFC]">
                  01
                </span>
                <div>
                  <p className="font-display text-xs font-bold text-white">
                    Client Identity
                  </p>
                  <p className="text-[11px] text-zinc-400">
                    Name, Gmail, Indian mobile & category
                  </p>
                </div>
              </div>
              <div className="glass-card flex items-center gap-3 rounded-2xl border border-sky-400/25 px-4 py-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/20 font-mono text-xs font-bold text-sky-200">
                  02
                </span>
                <div>
                  <p className="font-display text-xs font-bold text-white">
                    Project Blueprint
                  </p>
                  <p className="text-[11px] text-zinc-400">
                    Service, scope, budget & timeline
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-card gradient-border-glow rounded-3xl p-6 sm:p-10">
              {/* Success Banner */}
              <AnimatePresence>
                {submissionResult && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="status"
                    className="mb-8 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-400" />
                      <div>
                        <h3 className="font-display text-lg font-bold text-emerald-200">
                          Enquiry Submitted Successfully!
                        </h3>
                        <p className="mt-1 text-sm text-emerald-100/90">
                          Reference ID:{' '}
                          <span className="rounded bg-emerald-950/80 px-2 py-0.5 font-mono text-xs font-semibold text-cyan-300">
                            {submissionResult.enquiryId}
                          </span>{' '}
                          <span className="ml-2 rounded-full border border-emerald-400/30 bg-emerald-500/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-200">
                            Status: {submissionResult.enquiryStatus}
                          </span>
                        </p>
                        <p className="mt-2 text-xs text-emerald-200/80">
                          {submissionResult.message}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Error Banner */}
              <AnimatePresence>
                {submitError && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="alert"
                    className="mb-6 flex items-start gap-3 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-200"
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                    <span>{submitError}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} noValidate className="space-y-10">
                {/* Honeypot anti-spam field (hidden from real users) */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="websiteHoneypot">Leave this field empty</label>
                  <input
                    id="websiteHoneypot"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.websiteHoneypot}
                    onChange={(e) => updateField('websiteHoneypot', e.target.value)}
                  />
                </div>

                {/* SECTION 1: CLIENT INFORMATION */}
                <div>
                  <div className="flex items-center gap-3 border-b border-[rgba(148,163,184,0.18)] pb-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#3B82F6]/20 text-[#22D3EE]">
                      <User className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-widest text-cyan-300">
                        Section 01
                      </p>
                      <h2 className="font-display text-xl font-bold text-white">
                        Client Information
                      </h2>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                      >
                        Full Name <span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        placeholder="Enter your full name"
                        className={INPUT_CLASS}
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-rose-400">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="companyName"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                      >
                        Company / Business Name
                      </label>
                      <input
                        id="companyName"
                        type="text"
                        value={formData.companyName}
                        onChange={(e) => updateField('companyName', e.target.value)}
                        placeholder="Optional for individuals"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                      >
                        Gmail / Email Address <span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="yourname@gmail.com"
                        className={INPUT_CLASS}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="clientType"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                      >
                        Client Type <span className="text-rose-400">*</span>
                      </label>
                      <select
                        id="clientType"
                        required
                        value={formData.clientType}
                        onChange={(e) =>
                          updateField('clientType', e.target.value as ClientType | '')
                        }
                        className={INPUT_CLASS}
                      >
                        <option value="">Select client category</option>
                        {CLIENT_TYPE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="bg-navy-900">
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.clientType && (
                        <p className="mt-1 text-xs text-rose-400">{errors.clientType}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phoneNumber"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                      >
                        Phone Number (India) <span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="phoneNumber"
                        type="tel"
                        required
                        value={formData.phoneNumber}
                        onChange={(e) => updateField('phoneNumber', e.target.value)}
                        placeholder="+91 98765 43210"
                        className={INPUT_CLASS}
                      />
                      {errors.phoneNumber && (
                        <p className="mt-1 text-xs text-rose-400">{errors.phoneNumber}</p>
                      )}
                    </div>

                    <div>
                      <div className="mb-1.5 flex items-center justify-between gap-2">
                        <label
                          htmlFor="whatsappNumber"
                          className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
                        >
                          WhatsApp Number
                        </label>
                        <label className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] text-cyan-300">
                          <input
                            type="checkbox"
                            checked={sameAsPhone}
                            onChange={(e) => handleSameAsPhoneToggle(e.target.checked)}
                            className="h-3.5 w-3.5 rounded border-slate-600 bg-navy-950 text-[#22D3EE] focus:ring-0"
                          />
                          Same as phone
                        </label>
                      </div>
                      <input
                        id="whatsappNumber"
                        type="tel"
                        disabled={sameAsPhone}
                        value={formData.whatsappNumber}
                        onChange={(e) => updateField('whatsappNumber', e.target.value)}
                        placeholder="+91 98765 43210"
                        className={`${INPUT_CLASS} disabled:opacity-60`}
                      />
                      {errors.whatsappNumber && (
                        <p className="mt-1 text-xs text-rose-400">
                          {errors.whatsappNumber}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* SECTION 2: PROJECT INFORMATION */}
                <div>
                  <div className="flex items-center gap-3 border-b border-[rgba(148,163,184,0.18)] pb-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/20 text-cyan-300">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-widest text-cyan-300">
                        Section 02
                      </p>
                      <h2 className="font-display text-xl font-bold text-white">
                        Project Information
                      </h2>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="projectName"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                      >
                        Project Name <span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="projectName"
                        type="text"
                        required
                        value={formData.projectName}
                        onChange={(e) => updateField('projectName', e.target.value)}
                        placeholder="e.g. Smart Retail Billing Portal"
                        className={INPUT_CLASS}
                      />
                      {errors.projectName && (
                        <p className="mt-1 text-xs text-rose-400">{errors.projectName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="serviceType"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                      >
                        Required Service <span className="text-rose-400">*</span>
                      </label>
                      <select
                        id="serviceType"
                        required
                        value={formData.serviceType}
                        onChange={(e) =>
                          updateField('serviceType', e.target.value as ServiceOption | '')
                        }
                        className={INPUT_CLASS}
                      >
                        <option value="">Select a service</option>
                        {SERVICE_OPTIONS.map((service) => (
                          <option key={service} value={service} className="bg-navy-900">
                            {service}
                          </option>
                        ))}
                      </select>
                      {errors.serviceType && (
                        <p className="mt-1 text-xs text-rose-400">{errors.serviceType}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="estimatedBudget"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                      >
                        Estimated Budget <span className="text-rose-400">*</span>
                      </label>
                      <select
                        id="estimatedBudget"
                        required
                        value={formData.estimatedBudget}
                        onChange={(e) =>
                          updateField(
                            'estimatedBudget',
                            e.target.value as BudgetOption | '',
                          )
                        }
                        className={INPUT_CLASS}
                      >
                        <option value="">Select budget range</option>
                        {BUDGET_OPTIONS.map((budget) => (
                          <option key={budget} value={budget} className="bg-navy-900">
                            {budget}
                          </option>
                        ))}
                      </select>
                      {errors.estimatedBudget && (
                        <p className="mt-1 text-xs text-rose-400">
                          {errors.estimatedBudget}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="expectedDeadline"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                      >
                        Expected Project Deadline
                      </label>
                      <input
                        id="expectedDeadline"
                        type="date"
                        min={TODAY_ISO}
                        value={formData.expectedDeadline}
                        onChange={(e) =>
                          updateField('expectedDeadline', e.target.value)
                        }
                        className={INPUT_CLASS}
                      />
                      {errors.expectedDeadline && (
                        <p className="mt-1 text-xs text-rose-400">
                          {errors.expectedDeadline}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="projectDescription"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                      >
                        Project Description <span className="text-rose-400">*</span>
                      </label>
                      <textarea
                        id="projectDescription"
                        rows={3}
                        required
                        value={formData.projectDescription}
                        onChange={(e) =>
                          updateField('projectDescription', e.target.value)
                        }
                        placeholder="Summarize what your business or product does and what problem this software should solve..."
                        className={INPUT_CLASS}
                      />
                      {errors.projectDescription && (
                        <p className="mt-1 text-xs text-rose-400">
                          {errors.projectDescription}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="projectRequirements"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                      >
                        Project Requirements <span className="text-rose-400">*</span>
                      </label>
                      <textarea
                        id="projectRequirements"
                        rows={4}
                        required
                        value={formData.projectRequirements}
                        onChange={(e) =>
                          updateField('projectRequirements', e.target.value)
                        }
                        placeholder="List key features, pages, user roles, integrations (e.g., Razorpay payments, GST invoice PDF, admin login)..."
                        className={INPUT_CLASS}
                      />
                      {errors.projectRequirements && (
                        <p className="mt-1 text-xs text-rose-400">
                          {errors.projectRequirements}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="additionalInformation"
                        className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                      >
                        Additional Information
                      </label>
                      <textarea
                        id="additionalInformation"
                        rows={2}
                        value={formData.additionalInformation}
                        onChange={(e) =>
                          updateField('additionalInformation', e.target.value)
                        }
                        placeholder="Reference websites, preferred design style, or any extra notes (optional)..."
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                </div>

                {/* Submit Bar */}
                <div className="flex flex-col items-start justify-between gap-4 border-t border-[rgba(148,163,184,0.18)] pt-6 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span>
                      Your details are kept confidential and validated before submission.
                    </span>
                  </div>

                  <motion.button
                    whileHover={isSubmitting ? undefined : { scale: 1.02 }}
                    whileTap={isSubmitting ? undefined : { scale: 0.98 }}
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0E7490] px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-[#2563EB]/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Submitting Enquiry...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Submit Project Enquiry
                      </>
                    )}
                  </motion.button>
                </div>
              </form>
            </div>

            {/* Direct Fast-Track Contact Strip */}
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <a
                href={COMPANY_INFO.telLink}
                className="glass-card flex items-center gap-3 rounded-2xl border border-sky-400/20 p-4 transition hover:border-sky-400/50"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500/20 text-sky-300">
                  <PhoneCall className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-sky-300">
                    Prefer Calling?
                  </p>
                  <p className="truncate text-xs font-bold text-white">
                    {COMPANY_INFO.whatsappDisplay}
                  </p>
                </div>
              </a>

              <a
                href={COMPANY_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card flex items-center gap-3 rounded-2xl border border-emerald-400/20 p-4 transition hover:border-emerald-400/50"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
                  <MessageCircle className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                    WhatsApp Support
                  </p>
                  <p className="truncate text-xs font-bold text-white">
                    Instant Chat
                  </p>
                </div>
              </a>

              <a
                href={COMPANY_INFO.mailtoLink}
                className="glass-card flex items-center gap-3 rounded-2xl border border-[rgba(148,163,184,0.18)] p-4 transition hover:border-[#22D3EE]/50"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#3B82F6]/20 text-[#22D3EE]">
                  <Mail className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#22D3EE]">
                    Email Directly
                  </p>
                  <p className="truncate text-xs font-bold text-white">
                    {COMPANY_INFO.email}
                  </p>
                </div>
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
