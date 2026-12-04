import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { useLockBody } from '@/hooks/useLockBody';
import { useEscape } from '@/hooks/useEscape';
import { cn } from '@/utils/format';
import { theme } from '@/config/theme';

export interface GalleryImage { src: string; alt: string }

/** Instagram-style grid with reveal-on-scroll and a zoom lightbox. */
export function Gallery({ items, variant = 'instagram' }: { items: GalleryImage[]; variant?: 'instagram' | 'editorial' }) {
  const [active, setActive] = useState<number | null>(null);
  const close = useCallback(() => setActive(null), []);
  useLockBody(active !== null);
  useEscape(active !== null, close);
  const step = (d: number) => setActive((i) => (i === null ? i : (i + d + items.length) % items.length));

  return (
    <>
      <ul className={cn('grid gap-2 sm:gap-3', variant === 'instagram' ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2 lg:grid-cols-4')}>
        {items.map((img, i) => (
          <motion.li
            key={img.src + i}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '0px 0px -5% 0px' }}
            transition={{ duration: 0.9, delay: (i % 3) * 0.08, ease: theme.ease }}
            className={cn(variant === 'editorial' && i % 5 === 0 && 'col-span-2 row-span-2')}
          >
            <button
              type="button"
              onClick={() => setActive(i)}
              className="group relative block aspect-square w-full overflow-hidden bg-beige"
              aria-label={`Enlarge image: ${img.alt}`}
            >
              <img src={img.src} alt={img.alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-[1400ms] ease-luxe group-hover:scale-110" />
              <span className="absolute inset-0 flex items-center justify-center bg-espresso/0 opacity-0 transition-all duration-500 group-hover:bg-espresso/30 group-hover:opacity-100">
                <ZoomIn className="h-6 w-6 text-ivory" strokeWidth={1.2} />
              </span>
            </button>
          </motion.li>
        ))}
      </ul>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-espresso/95 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={active}
                src={items[active].src}
                alt={items[active].alt}
                className="max-h-[82vh] max-w-full object-contain"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease: theme.ease }}
                onClick={(e) => e.stopPropagation()}
              />
            </AnimatePresence>
            <p className="absolute bottom-6 left-0 right-0 px-6 text-center font-serif text-lg italic text-ivory/70">{items[active].alt}</p>
            <button onClick={close} className="absolute right-3 top-3 flex h-12 w-12 items-center justify-center text-ivory" aria-label="Close viewer"><X className="h-6 w-6" strokeWidth={1.2} /></button>
            <button onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-ivory/80 hover:text-ivory" aria-label="Previous image"><ChevronLeft className="h-7 w-7" strokeWidth={1} /></button>
            <button onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-ivory/80 hover:text-ivory" aria-label="Next image"><ChevronRight className="h-7 w-7" strokeWidth={1} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
