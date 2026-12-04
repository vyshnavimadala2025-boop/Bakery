import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Clock, Leaf, Truck } from 'lucide-react';
import { PageTransition } from '@/components/PageTransition';
import { ProductCard, WishlistButton } from '@/components/ProductCard';
import { QuantityStepper } from '@/components/QuantityStepper';
import { Button } from '@/components/Button';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { allergenNote, getCollection, getProduct, relatedProducts } from '@/data/products';
import { useAddToCart } from '@/hooks/useAddToCart';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { brand } from '@/config/brand';
import { theme } from '@/config/theme';
import { cn, formatPrice } from '@/utils/format';
import NotFound from './NotFound';

function Accordion({ title, children, defaultOpen = false }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-espresso/10">
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex w-full items-center justify-between py-5 text-left text-[0.68rem] font-medium uppercase tracking-[0.24em] text-espresso">
        {title}
        <ChevronDown className={cn('h-4 w-4 transition-transform duration-500', open && 'rotate-180')} strokeWidth={1.3} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, ease: theme.ease }} className="pb-6 text-sm leading-relaxed text-charcoal/70">
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ProductDetail() {
  const { slug = '' } = useParams();
  const product = getProduct(slug);
  const [size, setSize] = useState(product?.sizes[0].label ?? '');
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const addToCart = useAddToCart();
  useDocumentTitle(product?.name ?? 'Not found');

  useEffect(() => {
    setSize(product?.sizes[0].label ?? '');
    setQty(1);
    setActiveImg(0);
  }, [product]);

  if (!product) return <NotFound />;
  const collection = getCollection(product.category);
  const price = product.sizes.find((s) => s.label === size)?.price ?? product.price;
  const related = relatedProducts(product);

  return (
    <PageTransition>
      <section className="container-luxe pt-24 sm:pt-28 lg:pt-32">
        <nav aria-label="Breadcrumb" className="mb-6 text-[0.62rem] uppercase tracking-[0.22em] text-charcoal/50">
          <Link to="/menu" className="hover:text-espresso">Menu</Link>
          <span className="mx-2">/</span>
          <Link to={`/menu?category=${product.category}`} className="hover:text-espresso">{collection?.name}</Link>
          <span className="mx-2">/</span>
          <span className="text-espresso">{product.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Gallery */}
          <div className="lg:col-span-7">
            <div className="flex flex-col-reverse gap-3 sm:flex-row">
              <div className="no-scrollbar flex gap-3 overflow-x-auto sm:flex-col">
                {product.gallery.map((src, i) => (
                  <button
                    key={src + i}
                    onClick={() => setActiveImg(i)}
                    aria-label={`View image ${i + 1}`}
                    aria-current={activeImg === i}
                    className={cn('h-20 w-16 shrink-0 overflow-hidden bg-beige transition-opacity sm:h-24 sm:w-20', activeImg === i ? 'opacity-100 ring-1 ring-gold ring-offset-2 ring-offset-ivory' : 'opacity-55 hover:opacity-100')}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
              <div className="group relative aspect-[4/5] flex-1 overflow-hidden bg-beige sm:aspect-square lg:aspect-[4/5]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImg}
                    src={product.gallery[activeImg]}
                    alt={product.name}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: theme.ease }}
                    className="h-full w-full object-cover transition-transform duration-[1600ms] ease-luxe group-hover:scale-[1.04]"
                  />
                </AnimatePresence>
                {product.badge && <span className="absolute left-4 top-4 bg-ivory/90 px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.22em] text-espresso">{product.badge}</span>}
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">{collection?.name}</p>
              <h1 className="display mt-4 text-[2.6rem] sm:text-5xl lg:text-[3.6rem]">{product.name}</h1>
              <motion.p key={price} initial={{ opacity: 0.3, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mt-4 text-2xl tabular-nums text-espresso">
                {formatPrice(price)}
              </motion.p>
              <p className="mt-6 text-[0.95rem] leading-relaxed text-charcoal/75">{product.story}</p>

              <fieldset className="mt-8">
                <legend className="mb-3 text-[0.66rem] font-medium uppercase tracking-[0.22em] text-charcoal/60">Size · <span className="normal-case tracking-normal text-espresso">{size}</span></legend>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setSize(s.label)}
                      aria-pressed={size === s.label}
                      className={cn('flex min-h-[52px] flex-col items-start justify-center border px-4 py-2 text-left transition-colors', size === s.label ? 'border-espresso bg-espresso text-ivory' : 'border-espresso/20 text-espresso hover:border-espresso')}
                    >
                      <span className="text-xs">{s.label}</span>
                      <span className={cn('text-[0.68rem] tabular-nums', size === s.label ? 'text-champagne' : 'text-charcoal/50')}>{formatPrice(s.price)}</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <QuantityStepper value={qty} onDecrement={() => setQty((q) => Math.max(1, q - 1))} onIncrement={() => setQty((q) => Math.min(20, q + 1))} />
                <Button magnetic className="min-w-[220px] flex-1" onClick={() => addToCart(product, size, qty)}>
                  Add to Bag · {formatPrice(price * qty)}
                </Button>
                <WishlistButton id={product.id} name={product.name} className="h-12 w-12 border border-espresso/15" />
              </div>

              <ul className="mt-8 grid gap-3 text-xs text-charcoal/65 sm:grid-cols-3">
                <li className="flex items-center gap-2"><Truck className="h-4 w-4 text-gold" strokeWidth={1.3} /> Free over {formatPrice(brand.delivery.freeDeliveryThreshold)}</li>
                <li className="flex items-center gap-2"><Clock className="h-4 w-4 text-gold" strokeWidth={1.3} /> Baked to order</li>
                <li className="flex items-center gap-2"><Leaf className="h-4 w-4 text-gold" strokeWidth={1.3} /> No preservatives</li>
              </ul>

              <div className="mt-8 border-t border-espresso/10">
                <Accordion title="Description" defaultOpen>{product.description} Each piece is made in small batches and finished by hand; slight variations are the mark of the craft.</Accordion>
                <Accordion title="Ingredients">
                  <ul className="list-inside list-disc space-y-1">{product.ingredients.map((i) => <li key={i}>{i}</li>)}</ul>
                  <p className="mt-3 text-xs text-charcoal/50">Indicative ingredient list for the concept demo.</p>
                </Accordion>
                <Accordion title="Allergens">
                  <p>Contains: {product.allergens.join(', ')}.</p>
                  <p className="mt-3 text-xs text-charcoal/50">{allergenNote} Prepared in a kitchen that handles nuts, gluten, dairy and eggs.</p>
                </Accordion>
                <Accordion title="Delivery & Storage">
                  Delivered in insulated packaging in your chosen time slot. Store cakes and desserts refrigerated and enjoy within 48 hours; viennoiserie and breads are best on the day.
                </Accordion>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-luxe py-24 sm:py-32">
        <SectionHeading eyebrow="You may also love" title={<>Pairs <em className="text-gold">Beautifully</em> With</>} />
        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-14 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
        <Reveal className="mt-12"><Link to="/menu" className="text-[0.66rem] font-medium uppercase tracking-[0.24em] text-espresso"><span className="link-underline">Back to the menu</span></Link></Reveal>
      </section>
    </PageTransition>
  );
}
