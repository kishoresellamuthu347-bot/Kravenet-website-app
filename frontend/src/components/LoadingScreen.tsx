import { motion } from 'framer-motion';

export function LoadingScreen() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
        className="h-12 w-12 rounded-full border-2 border-violet-500/20 border-t-cyan-400 border-r-violet-500"
      />
      <p className="font-display text-sm tracking-widest text-slate-400 uppercase">
        Loading KraveNet...
      </p>
    </div>
  );
}

