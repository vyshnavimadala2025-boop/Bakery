import { useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, X } from 'lucide-react';
import { useCart, useCartCount, useCartSubtotal } from '@/store/cart';
import { useUI } from '@/store/ui';
import { useLockBody } from '@/hooks/useLockBody';
import { useEscape } from '@/hooks/useEscape';
import { theme } from '@/config/theme';
import { CartLine } from './CartLine';
import { FreeDeliveryProgress, Totals } from './OrderSummary';
import { Button } from './Button';

export function CartDrawer() {
  const open = useUI((s) => s.cartOpen);
  const closeCart = useUI((s) => s.closeCart);
  const items = useCart((s) => s.items);
  const count = useCartCount();
  const subtotal = useCartSubtotal();
  const navigate = useNavigate();
  const close = useCallback(() => closeCart(), [closeCart]);
  useLockBody(open);
  useEscape(open, close);

  const go = (to: string) => {
    close();
    navigate(to);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[60]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { delay: 0.2 } }}>
          <div className="absolute inset-0 bg-espresso/50 backdrop-blur-[2px]" onClick={close} aria-hidden />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Your bag"
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-ivory shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.6, ease: theme.ease }}
          >
            <div className="flex items-center justify-between border-b border-espresso/10 px-6 py-5">
              <h2 className="font-serif text-2xl">Your Bag <span className="ml-1 font-sans text-xs text-charcoal/50">({count})</span></h2>
              <button onClick={close} className="-mr-2 flex h-11 w-11 items-center justify-center" aria-label="Close bag"><X className="h-5 w-5" strokeWidth={1.3} /></button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
                <ShoppingBag className="h-10 w-10 text-gold" strokeWidth={1} />
                <p className="font-serif text-2xl text-espresso">Your bag is waiting.</p>
                <p className="text-sm text-charcoal/60">Begin with something freshly baked.</p>
                <Button onClick={() => go('/menu')}>Explore the Menu</Button>
              </div>
            ) : (
              <>
                <div className="px-6 pt-5"><FreeDeliveryProgress subtotal={subtotal} /></div>
                <ul className="flex-1 overflow-y-auto px-6">
                  <AnimatePresence initial={false}>
                    {items.map((i) => <CartLine key={i.key} item={i} onNavigate={close} />)}
                  </AnimatePresence>
                </ul>
                <div className="pb-safe border-t border-espresso/10 bg-beige/40 px-6 pt-5">
                  <Totals subtotal={subtotal} />
                  <div className="mt-5 grid grid-cols-2 gap-3 pb-2">
                    <Button variant="outline" onClick={() => go('/cart')}>View Bag</Button>
                    <Button onClick={() => go('/checkout')}>Checkout</Button>
                  </div>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
