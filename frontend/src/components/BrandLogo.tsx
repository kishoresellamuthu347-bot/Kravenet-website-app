import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

interface BrandLogoProps {
  showTagline?: boolean;
}

export function BrandLogo({ showTagline = false }: BrandLogoProps) {
  return (
    <Link to="/" className="group inline-flex items-center gap-3 focus:outline-none">
      <motion.div
        whileHover={{ scale: 1.06, rotate: 2 }}
        whileTap={{ scale: 0.96 }}
        className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-white/40 via-violet-500/70 to-blue-500/70 p-[1px] shadow-lg shadow-black/50"
      >
        <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-navy-950/95">
          <svg
            viewBox="0 0 36 36"
            className="h-6 w-6"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="brandK" x1="6" y1="6" x2="30" y2="30" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="50%" stopColor="#C4B5FD" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
            </defs>
            <path
              d="M9 7V29M9 18L24 7M14.5 14.5L26 29"
              stroke="url(#brandK)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </motion.div>

      <div className="flex flex-col">
        <span className="font-display text-xl font-bold tracking-tight text-white transition-colors group-hover:text-zinc-200">
          Krave<span className="gradient-text">Net</span>
        </span>
        {showTagline && (
          <span className="text-[11px] font-medium tracking-wider text-zinc-400 uppercase">
            Innovate. Develop. Transform.
          </span>
        )}
      </div>
    </Link>
  );
}
