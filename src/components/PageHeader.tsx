import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { theme } from '@/config/theme';

/** Editorial page opener for interior pages (ivory background, nav sits on top). */
export function PageHeader({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <section className="container-luxe pb-10 pt-32 sm:pt-40 lg:pb-16 lg:pt-48">
      <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: theme.ease }}>
        {eyebrow}
      </motion.p>
      <motion.h1
        className="display mt-5 max-w-4xl text-[2.9rem] sm:text-6xl lg:text-[5.2rem]"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.08, ease: theme.ease }}
      >
        {title}
      </motion.h1>
      {intro && (
        <motion.p className="mt-6 max-w-xl text-[0.95rem] leading-relaxed text-charcoal/70" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.18, ease: theme.ease }}>
          {intro}
        </motion.p>
      )}
      {children}
    </section>
  );
}
