import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { useUI } from '@/store/ui';
import { theme } from '@/config/theme';

export function ToastStack() {
  const toasts = useUI((s) => s.toasts);
  const dismiss = useUI((s) => s.dismissToast);
  const openCart = useUI((s) => s.openCart);
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[80] flex flex-col items-center gap-2 px-4 sm:bottom-6 sm:right-6 sm:left-auto sm:items-end" aria-live="polite">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.5, ease: theme.ease }}
            className="pointer-events-auto flex w-full max-w-sm items-center gap-4 bg-espresso px-5 py-4 text-ivory shadow-xl"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-champagne/50 text-champagne"><Check className="h-4 w-4" strokeWidth={1.5} /></span>
            <div className="min-w-0 flex-1">
              <p className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-champagne">{t.title}</p>
              {t.message && <p className="mt-0.5 truncate text-sm text-ivory/80">{t.message}</p>}
            </div>
            {t.title.startsWith('Added') && (
              <button onClick={() => { openCart(); dismiss(t.id); }} className="shrink-0 text-[0.62rem] uppercase tracking-[0.2em] text-ivory underline-offset-4 hover:underline">View</button>
            )}
            <button onClick={() => dismiss(t.id)} aria-label="Dismiss" className="shrink-0 text-ivory/50 hover:text-ivory"><X className="h-4 w-4" strokeWidth={1.4} /></button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
