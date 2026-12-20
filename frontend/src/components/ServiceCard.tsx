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
  const serviceIndex =
    ['web-pages', 'software-solutions', 'billing-software', 'ecommerce-websites', 'mobile-apps'].indexOf(
      service.id,
    ) + 1;

  return (
    <TiltCard className="group flex h-full flex-col justify-between overflow-hidden p-5 sm:p-6">
      <div>
        {/* Service Showcase Image Header */}
        <div className="relative h-44 w-full overflow-hidden rounded-xl border border-white/10 bg-navy-950">
          <img
            src={service.image}
            alt={service.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />

          {/* Floating Index Pill */}
          <span className="absolute right-3 top-3 rounded-full border border-white/20 bg-black/65 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-zinc-200 backdrop-blur-md">
            0{serviceIndex}
          </span>

          {/* Floating Icon Badge */}
          <div
            className={`absolute bottom-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${service.accentGradient} p-[1px] shadow-lg shadow-black/60`}
          >
            <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-navy-950/95">
              <Icon className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>

        <h3 className="mt-5 font-display text-xl font-bold text-white">
          {service.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-300">
          {service.description}
        </p>

        <ul className="mt-5 space-y-2">
          {service.features.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-2 text-xs font-medium text-zinc-300 sm:text-sm"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
        {onSelectDetails ? (
          <button
            type="button"
            onClick={() => onSelectDetails(service)}
            className="text-xs font-semibold text-zinc-200 transition hover:text-sky-300"
          >
            View Details →
          </button>
        ) : (
          <Link
            to={`/services#${service.id}`}
            className="text-xs font-semibold text-zinc-200 transition hover:text-sky-300"
          >
            Explore Details →
          </Link>
        )}

        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
          <Link
            to={`/enquiry?service=${encodeURIComponent(service.enquiryValue)}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-3.5 py-2 text-xs font-semibold text-white ring-1 ring-white/15 shadow-md shadow-violet-600/20 transition hover:brightness-110"
          >
            {compact ? 'Get Quote' : 'Get a Quote'}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </motion.div>
      </div>
    </TiltCard>
  );
}
