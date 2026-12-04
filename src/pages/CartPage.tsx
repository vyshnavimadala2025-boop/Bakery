import { AnimatePresence } from 'framer-motion';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { PageTransition } from '@/components/PageTransition';
import { PageHeader } from '@/components/PageHeader';
import { CartLine } from '@/components/CartLine';
import { FreeDeliveryProgress, Totals } from '@/components/OrderSummary';
import { ButtonLink } from '@/components/Button';
import { ProductCard } from '@/components/ProductCard';
import { useCart, useCartCount, useCartSubtotal } from '@/store/cart';
import { bestsellers } from '@/data/products';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export default function CartPage() {
  useDocumentTitle('Your Bag');
  const items = useCart((s) => s.items);
  const clear = useCart((s) => s.clear);
  const count = useCartCount();
  const subtotal = useCartSubtotal();

  return (
    <PageTransition>
      <PageHeader eyebrow={`${count} ${count === 1 ? 'item' : 'items'}`} title={<>Your <em className="text-gold">Bag</em></>} />
      <section className="container-luxe pb-24 sm:pb-32">
        {items.length === 0 ? (
          <div className="flex flex-col items-start gap-6 border-t border-espresso/10 py-16">
            <ShoppingBag className="h-10 w-10 text-gold" strokeWidth={1} />
            <p className="font-serif text-3xl text-espresso">Your bag is empty — for now.</p>
            <ButtonLink to="/menu">Explore the Menu <ArrowRight className="h-4 w-4" strokeWidth={1.3} /></ButtonLink>
            <div className="mt-16 grid w-full grid-cols-1 gap-x-6 gap-y-14 min-[480px]:grid-cols-2 lg:grid-cols-4">
              {bestsellers.slice(0, 4).map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </div>
        ) : (
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-8">
              <ul className="border-t border-espresso/10">
                <AnimatePresence initial={false}>
                  {items.map((i) => <CartLine key={i.key} item={i} large />)}
                </AnimatePresence>
              </ul>
              <div className="mt-6 flex items-center justify-between">
                <ButtonLink to="/menu" variant="ghost" className="!px-0"><span className="link-underline">Continue shopping</span></ButtonLink>
                <button onClick={clear} className="text-[0.62rem] uppercase tracking-[0.2em] text-charcoal/50 hover:text-red-800">Clear bag</button>
              </div>
            </div>
            <aside className="lg:col-span-4">
              <div className="space-y-6 bg-beige/50 p-6 sm:p-8 lg:sticky lg:top-28">
                <h2 className="font-serif text-3xl">Summary</h2>
                <FreeDeliveryProgress subtotal={subtotal} />
                <Totals subtotal={subtotal} />
                <ButtonLink to="/checkout" magnetic className="w-full">Proceed to Checkout <ArrowRight className="h-4 w-4" strokeWidth={1.3} /></ButtonLink>
              </div>
            </aside>
          </div>
        )}
      </section>
    </PageTransition>
  );
}
