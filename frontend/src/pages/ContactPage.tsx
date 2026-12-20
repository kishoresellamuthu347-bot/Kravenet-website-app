import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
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
  const [preparedLinks, setPreparedLinks] = useState<{
    mailto: string;
    whatsapp: string;
  } | null>(null);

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
            title="Let’s start a"
            highlight="conversation"
            subtitle="Reach out directly via Gmail or WhatsApp, send a quick message below, or launch our full Project Enquiry Form for a detailed quote."
          />

          <div className="mt-14 grid gap-8 lg:grid-cols-12">
            {/* Direct Contact Channels */}
            <ScrollReveal direction="left" className="space-y-5 lg:col-span-5">
              <a
                href={COMPANY_INFO.mailtoLink}
                className="glass-card gradient-border-glow block rounded-2xl p-6 transition hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/20 text-violet-300">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Official Email (Gmail)
                    </p>
                    <p className="mt-1 truncate font-display text-lg font-bold text-white">
                      {COMPANY_INFO.email}
                    </p>
                    <p className="mt-1 text-xs text-cyan-300">
                      Click to open email client →
                    </p>
                  </div>
                </div>
              </a>

              <a
                href={COMPANY_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card gradient-border-glow block rounded-2xl p-6 transition hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
                    <MessageCircle className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      WhatsApp Direct
                    </p>
                    <p className="mt-1 font-display text-lg font-bold text-white">
                      {COMPANY_INFO.whatsappDisplay}
                    </p>
                    <p className="mt-1 text-xs text-emerald-300">
                      Click to start WhatsApp chat →
                    </p>
                  </div>
                </div>
              </a>

              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/20 text-blue-300">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Availability
                    </p>
                    <p className="mt-1 font-display text-base font-bold text-white">
                      {COMPANY_INFO.location}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Planning a full software or website build? Use our
                      structured Project Enquiry Form for faster estimation.
                    </p>
                    <Link
                      to="/enquiry"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
                    >
                      Go to Project Enquiry Form
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Quick Contact Form */}
            <ScrollReveal direction="right" className="lg:col-span-7">
              <div className="glass-card gradient-border-glow rounded-3xl p-6 sm:p-8">
                <h2 className="font-display text-2xl font-bold text-white">
                  Send a Quick Message
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  For detailed project scopes & budgets, please use the{' '}
                  <Link to="/enquiry" className="text-cyan-300 hover:underline">
                    Project Enquiry Form
                  </Link>
                  .
                </p>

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
                          Your message is ready to send!
                        </p>
                        <p className="mt-1 text-xs text-emerald-200/80">
                          Choose how you’d like to send your pre-filled message,
                          or submit a structured brief via the Project Enquiry Form.
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <a
                            href={preparedLinks.mailto}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-violet-500"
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
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Your Name <span className="text-rose-400">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="e.g. Kishore Kumar"
                        className="w-full rounded-xl border border-white/10 bg-navy-950/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Email Address <span className="text-rose-400">*</span>
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="you@gmail.com"
                        className="w-full rounded-xl border border-white/10 bg-navy-950/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Phone Number (Optional)
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="+91 9876543210"
                        className="w-full rounded-xl border border-white/10 bg-navy-950/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-rose-400">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Subject <span className="text-rose-400">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.subject}
                        onChange={(e) => handleChange('subject', e.target.value)}
                        placeholder="Website / App Consultation"
                        className="w-full rounded-xl border border-white/10 bg-navy-950/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
                      />
                      {errors.subject && (
                        <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Message <span className="text-rose-400">*</span>
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Tell us briefly how KraveNet can help you..."
                      className="w-full rounded-xl border border-white/10 bg-navy-950/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-500 focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
                    )}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:brightness-110"
                  >
                    <Send className="h-4 w-4" />
                    Send Message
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

