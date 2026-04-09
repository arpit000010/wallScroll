import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../utils/cn';

export const HeroImage = ({ src, alt, className, month, year }) => {
  return (
    <div className={cn("relative overflow-hidden rounded-xl shadow-2xl group", className)}>
      <AnimatePresence mode="wait">
        <motion.div
          key={src}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, ease: "circOut" }}
          className="w-full h-full"
        >
          <img
            src={src}
            alt={alt}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>
      
      <div className="absolute bottom-6 right-8 text-right text-white">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <span className="text-xl font-light tracking-[0.2em] block">{year}</span>
          <h2 className="text-4xl font-bold tracking-tighter leading-none">{month}</h2>
        </motion.div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-8 bg-white/10 backdrop-blur-sm border-b border-white/20 flex justify-center items-center gap-4">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="w-2 h-4 bg-zinc-800/40 rounded-full" />
        ))}
      </div>
    </div>
  );
};
