import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

interface BrandLogoProps {
  showTagline?: boolean;
}

export function BrandLogo({ showTagline = false }: BrandLogoProps) {
  return (
    <Link to="/" className="group inline-flex items-center gap-3 focus:outline-none">
      <motion.div
        whileHover={{ scale: 1.06, rotate: 1.5 }}
        whileTap={{ scale: 0.96 }}
        className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/20 bg-[#050d21] p-[1px] shadow-lg shadow-blue-500/20"
      >
        <img
          src="/images/kravenet-logo.jpg"
          alt="KraveNet Logo"
          className="h-full w-full scale-125 rounded-[10px] object-cover"
        />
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
