import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { getCollection, getProduct } from '@/data/products';
import { useUI } from '@/store/ui';
import { useLockBody } from '@/hooks/useLockBody';
import { useEscape } from '@/hooks/useEscape';
import { useAddToCart } from '@/hooks/useAddToCart';
import { cn, formatPrice } from '@/utils/format';
import { theme } from '@/config/theme';
import { QuantityStepper } from './QuantityStepper';
import { WishlistButton } from './ProductCard';
import { Button } from './Button';

export function QuickViewModal() {
  const slug = useUI((s) => s.quickViewSlug);
  const close = useUI((s) => s.closeQuickView);
  const product = slug ? getProduct(slug) : undefined;
  const [size, setSize] = useState('');
  const [qty, setQty] = useState(1);
  const addToCart = useAddToCart();
  const onClose = useCallback(() => close(), [close]);

  useLockBody(!!product);
  useEscape(!!product, onClose);
  useEffect(() => {
    if (product) {
      setSize(product.sizes[0].label);
      setQty(1);
    }
  }, [product]);

  const price = product?.sizes.find((s) => s.label === size)?.price ?? product?.price ?? 0;

  return (
    <AnimatePresence>
      {product && (
        <motion.div className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="absolute inset-0 bg-espresso/60 backdrop-blur-sm" onClick={onClose} aria-hidden />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Quick view: ${product.name}`}
            className="relative z-10 grid max-h-[92vh] w-full max-w-5xl overflow-y-auto bg-ivory sm:grid-cols-2"
            initial={{ y: 60, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.6, ease: theme.ease }}
          >
            <button onClick={onClose} className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-ivory/90 text-espresso" aria-label="Close quick view">
              <X className="h-5 w-5" strokeWidth={1.3} />
            </button>
            <div className="aspect-[4/3] overflow-hidden bg-beige sm:aspect-auto sm:min-h-[520px]">
              <motion.img initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 1.2, ease: theme.ease }} src={product.image} alt={product.name} className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-col p-6 sm:p-10">
              <p className="eyebrow">{getCollection(product.category)?.name}</p>
              <h2 className="mt-3 font-serif text-4xl leading-tight">{product.name}</h2>
              <p className="mt-3 text-xl tabular-nums text-espresso">{formatPrice(price)}</p>
              <p className="mt-5 text-sm leading-relaxed text-charcoal/70">{product.story}</p>

              <fieldset className="mt-7">
                <legend className="mb-3 text-[0.66rem] font-medium uppercase tracking-[0.22em] text-charcoal/60">Size</legend>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setSize(s.label)}
                      aria-pressed={size === s.label}
                      className={cn('min-h-[44px] border px-4 text-xs transition-colors', size === s.label ? 'border-espresso bg-espresso text-ivory' : 'border-espresso/20 text-espresso hover:border-espresso')}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <QuantityStepper value={qty} onDecrement={() => setQty((q) => Math.max(1, q - 1))} onIncrement={() => setQty((q) => Math.min(20, q + 1))} />
                <Button
                  className="flex-1"
                  onClick={() => {
                    addToCart(product, size, qty);
                    onClose();
                  }}
                >
                  Add to Bag · {formatPrice(price * qty)}
                </Button>
                <WishlistButton id={product.id} name={product.name} className="border border-espresso/15" />
              </div>
              <Link to={`/product/${product.slug}`} onClick={onClose} className="group mt-7 inline-flex items-center gap-2 self-start text-[0.66rem] font-medium uppercase tracking-[0.24em] text-espresso">
                <span className="link-underline">View full details</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.3} />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
