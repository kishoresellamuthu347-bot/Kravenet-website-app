import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  Send,
} from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  PageTransition,
  ScrollReveal,
  SectionHeader,
} from '../components/MotionPrimitives';
import { COMPANY_INFO } from '../data/kravenetData';
import type { ContactFormData, ContactFormErrors } from '../types';
import { validateContactForm } from '../utils/validators';

const INITIAL_CONTACT: ContactFormData = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_CONTACT);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [preparedLinks, setPreparedLinks] = useState<{
    mailto: string;
    whatsapp: string;
  } | null>(null);

  function handleCopy(value: string, field: 'email' | 'phone') {
    void navigator.clipboard?.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  }

  function handleChange(field: keyof ContactFormData, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (preparedLinks) setPreparedLinks(null);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validateContactForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const bodyText = `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\nPhone: ${formData.phone.trim() || 'N/A'}\n\n${formData.message.trim()}`;
    const mailto = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(formData.subject.trim())}&body=${encodeURIComponent(bodyText)}`;
    const whatsapp = `${COMPANY_INFO.whatsappLink}?text=${encodeURIComponent(`Hi KraveNet! [${formData.subject.trim()}]\n${bodyText}`)}`;

    setPreparedLinks({ mailto, whatsapp });
    setFormData(INITIAL_CONTACT);
  }

  return (
    <PageTransition>
      <section className="pb-20 pt-14 sm:pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Contact Us"
            title="Direct channels built for"
            highlight="fast responses"
            subtitle="Call us directly, chat on WhatsApp, send an email to our official Gmail, or submit a structured Project Enquiry for a detailed proposal."
          />

          <div className="mt-10 grid gap-6 sm:mt-14 lg:grid-cols-12 lg:gap-8">
            {/* Distinct Direct Contact Cards (Mail, Call, WhatsApp, Availability) */}
            <ScrollReveal direction="up" className="min-w-0 space-y-4 lg:col-span-5">
              {/* 1. Official Gmail Card */}
              <div className="glass-card min-w-0 rounded-2xl border border-[rgba(148,163,184,0.18)] bg-gradient-to-br from-[#0B1628] via-[#0B1628]/95 to-[#050B18] p-4 sm:p-5 transition hover:-translate-y-0.5 hover:border-[#22D3EE]/50">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 flex-1 items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#3B82F6]/20 text-[#F8FAFC]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#22D3EE]">
                        Official Gmail
                      </span>
                      <p className="mt-0.5 break-all font-display text-sm font-bold text-white sm:text-base">
                        {COMPANY_INFO.email}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(COMPANY_INFO.email, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[rgba(148,163,184,0.18)] bg-[#0B1628]/85 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-200 hover:border-[#22D3EE]"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <a
                  href={COMPANY_INFO.mailtoLink}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB]/90 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#3B82F6]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Compose Email Now
                </a>
              </div>

              {/* 2. Direct Phone Call Card */}
              <div className="glass-card min-w-0 rounded-2xl border border-sky-400/25 bg-gradient-to-br from-sky-600/15 via-black/60 to-black/80 p-4 sm:p-5 transition hover:-translate-y-0.5 hover:border-sky-400/50">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 flex-1 items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/20 text-sky-200">
                      <PhoneCall className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-sky-300">
                        Direct Call Line
                      </span>
                      <p className="mt-0.5 font-display text-base font-bold text-white sm:text-lg">
                        {COMPANY_INFO.whatsappDisplay}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(COMPANY_INFO.whatsappDisplay, 'phone')}
                    aria-label="Copy phone number"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[rgba(148,163,184,0.18)] bg-[#0B1628]/85 px-2.5 py-1.5 text-[11px] font-semibold text-zinc-200 hover:border-sky-400"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <a
                  href={COMPANY_INFO.telLink}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-600/90 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-sky-500"
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  Call {COMPANY_INFO.whatsappDisplay}
                </a>
              </div>

              {/* 3. WhatsApp Business Card */}
              <div className="glass-card min-w-0 rounded-2xl border border-emerald-400/25 bg-gradient-to-br from-emerald-600/15 via-black/60 to-black/80 p-4 sm:p-5 transition hover:-translate-y-0.5 hover:border-emerald-400/50">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/20 text-emerald-200">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-emerald-300">
                        WhatsApp Instant Chat
                      </span>
                      <p className="mt-0.5 font-display text-base font-bold text-white sm:text-lg">
                        {COMPANY_INFO.whatsappDisplay}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-200">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    Fast Reply
                  </span>
                </div>
                <a
                  href={COMPANY_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600/90 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-500"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Start WhatsApp Chat
                </a>
              </div>

              {/* 4. Location & Enquiry Redirect */}
              <div className="glass-card min-w-0 rounded-2xl p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[rgba(148,163,184,0.18)] bg-white/5 text-zinc-200">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-sm font-bold text-white">
                      {COMPANY_INFO.location}
                    </p>
                    <p className="mt-1 text-xs text-zinc-400">
                      Need a detailed quote for web, billing, e-commerce, or mobile apps?
                    </p>
                    <Link
                      to="/enquiry"
                      className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 hover:text-sky-200"
                    >
                      Launch Full Project Enquiry Form
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Quick Contact Form */}
            <ScrollReveal direction="up" delay={0.08} className="min-w-0 lg:col-span-7">
              <div className="glass-card gradient-border-glow rounded-3xl p-5 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(148,163,184,0.18)] pb-4">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-sky-300">
                      Quick Message Composer
                    </span>
                    <h2 className="mt-1 font-display text-2xl font-bold text-white">
                      Send a Quick Message
                    </h2>
                  </div>
                  <Link
                    to="/enquiry"
                    className="rounded-xl border border-[#3B82F6]/30 bg-[#0B1628] px-3 py-1.5 text-xs font-semibold text-[#F8FAFC] hover:bg-[#3B82F6]/20"
                  >
                    Full Quote Form →
                  </Link>
                </div>

                {preparedLinks && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-emerald-200"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                      <div>
                        <p className="font-semibold">
                          Step 2: Choose how to send your message
                        </p>
                        <p className="mt-1 text-xs text-emerald-200/85">
                          Your message is formatted below but not sent yet. Click Gmail or WhatsApp to deliver it directly to KraveNet.
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <a
                            href={preparedLinks.mailto}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#3B82F6]"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            Send via Gmail / Email
                          </a>
                          <a
                            href={preparedLinks.whatsapp}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            Send via WhatsApp
                          </a>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-300">
                        Your Name <span className="text-rose-400">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="e.g. Kishore Kumar"
                        className="w-full rounded-xl border border-[rgba(148,163,184,0.18)] bg-[#0B1628]/90 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#22D3EE] focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/20"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-300">
                        Email Address <span className="text-rose-400">*</span>
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="you@gmail.com"
                        className="w-full rounded-xl border border-[rgba(148,163,184,0.18)] bg-[#0B1628]/90 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#22D3EE] focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/20"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-300">
                        Phone Number (Optional)
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="+91 9876543210"
                        className="w-full rounded-xl border border-[rgba(148,163,184,0.18)] bg-[#0B1628]/90 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#22D3EE] focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/20"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-rose-400">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-300">
                        Subject <span className="text-rose-400">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.subject}
                        onChange={(e) => handleChange('subject', e.target.value)}
                        placeholder="Website / App Consultation"
                        className="w-full rounded-xl border border-[rgba(148,163,184,0.18)] bg-[#0B1628]/90 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#22D3EE] focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/20"
                      />
                      {errors.subject && (
                        <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-300">
                      Message <span className="text-rose-400">*</span>
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Tell us briefly how KraveNet can help you..."
                      className="w-full rounded-xl border border-[rgba(148,163,184,0.18)] bg-[#0B1628]/90 px-4 py-3 text-sm text-white placeholder:text-zinc-500 focus:border-[#22D3EE] focus:outline-none focus:ring-2 focus:ring-[#22D3EE]/20"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
                    )}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0E7490] px-6 py-3.5 text-sm font-semibold text-white ring-1 ring-white/20 shadow-lg shadow-[#2563EB]/25 transition hover:brightness-110"
                  >
                    <Send className="h-4 w-4" />
                    Prepare & Send Message
                  </motion.button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
