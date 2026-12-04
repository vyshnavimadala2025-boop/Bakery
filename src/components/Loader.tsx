import { motion } from 'framer-motion';
import { brand } from '@/config/brand';
import { theme } from '@/config/theme';

/** Short branded intro: letters rise in, a gold rule draws, then the curtain lifts. */
export function Loader() {
  const letters = brand.wordmark.primary.split('');
  const second = brand.wordmark.secondary.split('');
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-espresso"
      initial={{ opacity: 1 }}
      exit={{ y: '-100%', transition: { duration: 0.9, ease: theme.ease } }}
      aria-label="Loading"
      role="status"
    >
      <div className="flex flex-col items-center px-6 text-center">
        <div className="flex overflow-hidden pt-[0.3em] font-serif text-[2.1rem] font-light tracking-[0.3em] text-ivory sm:text-6xl">
          {letters.map((l, i) => (
            <motion.span key={`a${i}`} initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 0.1 + i * 0.05, duration: 0.8, ease: theme.ease }}>
              {l}
            </motion.span>
          ))}
          <span className="w-[0.4em]" />
          {second.map((l, i) => (
            <motion.span
              key={`b${i}`}
              className="text-champagne"
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ delay: 0.45 + i * 0.05, duration: 0.8, ease: theme.ease }}
            >
              {l}
            </motion.span>
          ))}
        </div>
        <motion.span
          className="mt-6 block h-px w-40 origin-left bg-gold"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.7, duration: 0.9, ease: theme.ease }}
        />
        <motion.p
          className="mt-5 font-serif text-base italic text-ivory/60 sm:text-lg"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8, ease: theme.ease }}
        >
          {brand.tagline}
        </motion.p>
      </div>
    </motion.div>
  );
}
