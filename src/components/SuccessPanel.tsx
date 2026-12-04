import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import type { ReactNode } from 'react';
import { theme } from '@/config/theme';

export function SuccessPanel({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: theme.ease }}
      className="flex flex-col items-start gap-5 py-6"
      role="status"
    >
      <motion.span
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.15, duration: 0.6, ease: theme.ease }}
        className="flex h-14 w-14 items-center justify-center rounded-full border border-gold text-gold"
      >
        <Check strokeWidth={1.2} className="h-6 w-6" />
      </motion.span>
      <h3 className="font-serif text-3xl text-espresso">{title}</h3>
      <div className="max-w-md text-sm leading-relaxed text-charcoal/70">{children}</div>
      {action}
    </motion.div>
  );
}
