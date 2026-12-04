import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { navLinks } from '@/data/content';
import { brand } from '@/config/brand';
import { useUI } from '@/store/ui';
import { useLockBody } from '@/hooks/useLockBody';
import { useEscape } from '@/hooks/useEscape';
import { theme } from '@/config/theme';
import { useCallback } from 'react';

export function MobileMenu() {
  const { menuOpen, setMenu } = useUI();
  useLockBody(menuOpen);
  const close = useCallback(() => setMenu(false), [setMenu]);
  useEscape(menuOpen, close);

  return (
    <AnimatePresence>
      {menuOpen && (
        <motion.div
          className="grain fixed inset-0 z-[45] flex flex-col bg-espresso lg:hidden"
          initial={{ y: '-100%' }}
          animate={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.75, ease: theme.ease }}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <motion.ul
            className="container-luxe mt-28 flex flex-1 flex-col gap-1"
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.3 } } }}
          >
            {navLinks.map((l, i) => (
              <motion.li
                key={l.to}
                className="overflow-hidden border-b border-ivory/10"
                variants={{ hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: theme.ease } } }}
              >
                <Link to={l.to} onClick={close} className="group flex items-baseline justify-between py-4">
                  <span className="font-serif text-[2.4rem] font-light leading-none text-ivory">{l.label}</span>
                  <span className="text-[0.65rem] tracking-[0.3em] text-champagne/70">0{i + 1}</span>
                </Link>
              </motion.li>
            ))}
          </motion.ul>
          <motion.div
            className="container-luxe pb-safe pb-8 text-ivory/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 0.8 } }}
          >
            <Link to="/custom-cakes" onClick={close} className="mb-6 inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.26em] text-champagne">
              Begin a custom cake <ArrowUpRight className="h-4 w-4" strokeWidth={1.3} />
            </Link>
            <p className="font-serif text-lg italic">{brand.tagline}</p>
            <p className="mt-2 text-xs">{brand.contact.email} · <span className="text-ivory/40">placeholder</span></p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
