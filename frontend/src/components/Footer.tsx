import { Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO, SERVICES } from '../data/kravenetData';
import { BrandLogo } from './BrandLogo';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-navy-950/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandLogo showTagline />
            <p className="text-sm leading-relaxed text-slate-400">
              {COMPANY_INFO.description}
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Security-First Engineering</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/" className="transition hover:text-cyan-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-cyan-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition hover:text-cyan-300">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/support" className="transition hover:text-cyan-300">
                  Support & Care
                </Link>
              </li>
              <li>
                <Link to="/enquiry" className="transition hover:text-cyan-300">
                  Project Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.id}`}
                    className="transition hover:text-cyan-300"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Connect With Us
            </h3>
            <div className="mt-4 space-y-3">
              <a
                href={COMPANY_INFO.mailtoLink}
                className="flex items-center gap-3 rounded-xl border border-[rgba(148,163,184,0.18)] bg-navy-900/70 p-3 text-sm text-slate-300 transition hover:border-[#22D3EE]/45 hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#22D3EE]" />
                <span className="truncate">{COMPANY_INFO.email}</span>
              </a>

              <a
                href={COMPANY_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-[rgba(148,163,184,0.18)] bg-navy-900/70 p-3 text-sm text-slate-300 transition hover:border-emerald-500/40 hover:text-white"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>WhatsApp: {COMPANY_INFO.whatsappDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {CURRENT_YEAR} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/admin" className="text-slate-400 transition hover:text-cyan-300">
              Admin Portal
            </Link>
            <span className="text-slate-700">·</span>
            <p className="font-mono text-slate-400">
              Innovate. Develop. Transform.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
