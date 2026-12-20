import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Globe,
  Receipt,
  ShoppingBag,
  Smartphone,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ServiceIconKey, ServiceItem } from '../types';
import { TiltCard } from './MotionPrimitives';

const ICON_MAP: Record<ServiceIconKey, typeof Globe> = {
  globe: Globe,
  cpu: Cpu,
  receipt: Receipt,
  shopping: ShoppingBag,
  smartphone: Smartphone,
};

interface ServiceCardProps {
  service: ServiceItem;
  onSelectDetails?: (service: ServiceItem) => void;
  compact?: boolean;
}

export function ServiceCard({
  service,
  onSelectDetails,
  compact = false,
}: ServiceCardProps) {
  const Icon = ICON_MAP[service.icon];

  return (
    <TiltCard className="flex h-full flex-col justify-between p-6 sm:p-7">
      <div>
        <div className="flex items-start justify-between gap-4">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${service.accentGradient} p-[1px] shadow-lg shadow-blue-500/15`}
          >
            <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-navy-950/90">
              <Icon className="h-6 w-6 text-cyan-300" />
            </div>
          </div>
          <span className="rounded-full border border-slate-700/80 bg-navy-900/80 px-2.5 py-1 font-mono text-[11px] text-slate-400">
            0{['web-pages', 'software-solutions', 'billing-software', 'ecommerce-websites', 'mobile-apps'].indexOf(service.id) + 1}
          </span>
        </div>

        <h3 className="mt-5 font-display text-xl font-bold text-white">
          {service.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          {service.description}
        </p>

        <ul className="mt-5 space-y-2">
          {service.features.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-2 text-xs font-medium text-slate-300 sm:text-sm"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-violet-400" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
        {onSelectDetails ? (
          <button
            type="button"
            onClick={() => onSelectDetails(service)}
            className="text-xs font-semibold text-cyan-300 transition hover:text-cyan-200"
          >
            View Details →
          </button>
        ) : (
          <Link
            to={`/services#${service.id}`}
            className="text-xs font-semibold text-cyan-300 transition hover:text-cyan-200"
          >
            Explore Details →
          </Link>
        )}

        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
          <Link
            to={`/enquiry?service=${encodeURIComponent(service.enquiryValue)}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-3.5 py-2 text-xs font-semibold text-white shadow-md shadow-violet-600/25 transition hover:from-violet-500 hover:to-blue-500"
          >
            {compact ? 'Get Quote' : 'Get a Quote'}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </motion.div>
      </div>
    </TiltCard>
  );
}

