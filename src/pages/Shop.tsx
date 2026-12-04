import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Search, X } from 'lucide-react';
import { PageTransition } from '@/components/PageTransition';
import { PageHeader } from '@/components/PageHeader';
import { ProductCard } from '@/components/ProductCard';
import { Reveal } from '@/components/Reveal';
import { ButtonLink } from '@/components/Button';
import { collections, getCollection, products, type CategorySlug, type Product } from '@/data/products';
import { useWishlist } from '@/store/wishlist';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { cn } from '@/utils/format';
import { theme } from '@/config/theme';

type Sort = 'featured' | 'price-asc' | 'price-desc' | 'name';
const SORTS: { id: Sort; label: string }[] = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price: low to high' },
  { id: 'price-desc', label: 'Price: high to low' },
  { id: 'name', label: 'Name: A – Z' },
];

const minPrice = (p: Product) => Math.min(...p.sizes.map((s) => s.price));

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const category = (params.get('category') ?? '') as CategorySlug | '';
  const q = params.get('q') ?? '';
  const sort = (params.get('sort') as Sort) || 'featured';
  const wishlistOnly = params.get('view') === 'wishlist';
  const wishIds = useWishlist((s) => s.ids);
  const activeCollection = category ? getCollection(category) : undefined;
  useDocumentTitle(activeCollection ? activeCollection.name : wishlistOnly ? 'Wishlist' : 'Menu');

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    setParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    let list = products.filter((p) => {
      if (wishlistOnly && !wishIds.includes(p.id)) return false;
      if (category && p.category !== category) return false;
      if (!term) return true;
      return [p.name, p.description, getCollection(p.category)?.name ?? '', ...p.ingredients].join(' ').toLowerCase().includes(term);
    });
    list = [...list];
    if (sort === 'price-asc') list.sort((a, b) => minPrice(a) - minPrice(b));
    else if (sort === 'price-desc') list.sort((a, b) => minPrice(b) - minPrice(a));
    else if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
    else list.sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    return list;
  }, [q, category, sort, wishlistOnly, wishIds]);

  // Editorial view: grouped by collection when nothing is filtered
  const editorial = !category && !q && sort === 'featured' && !wishlistOnly;

  return (
    <PageTransition>
      <PageHeader
        eyebrow={wishlistOnly ? 'Saved for later' : 'The Menu'}
        title={
          wishlistOnly ? <>Your <em className="text-gold">Wishlist</em></> : activeCollection ? <>{activeCollection.name}</> : <>A Menu of <em className="text-gold">Quiet Indulgence</em></>
        }
        intro={activeCollection?.description ?? (wishlistOnly ? 'The creations you’ve saved, kept safely in this browser.' : 'Baked each morning in small batches. Choose by collection, search by flavour, or simply wander.')}
      />

      {/* Sticky filter bar */}
      <div className="sticky top-[68px] z-30 border-y border-espresso/10 bg-ivory/95 backdrop-blur-md lg:top-[84px]">
        <div className="container-luxe flex flex-col gap-3 py-3 2xl:flex-row 2xl:items-center 2xl:justify-between 2xl:gap-8">
          <div className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 sm:mx-0 sm:px-0" role="tablist" aria-label="Filter by collection">
            {[{ slug: '', name: 'All' }, ...collections].map((c) => {
              const active = category === c.slug && !wishlistOnly;
              return (
                <button
                  key={c.slug || 'all'}
                  role="tab"
                  aria-selected={active}
                  onClick={() => update({ category: c.slug || null, view: null })}
                  className={cn('relative shrink-0 px-3.5 py-2.5 text-[0.66rem] font-medium uppercase tracking-[0.2em] transition-colors', active ? 'text-espresso' : 'text-charcoal/55 hover:text-espresso')}
                >
                  {c.name}
                  {active && <motion.span layoutId="cat-underline" className="absolute inset-x-3.5 bottom-1 h-px bg-gold" transition={{ duration: 0.5, ease: theme.ease }} />}
                </button>
              );
            })}
            <button
              onClick={() => update({ view: wishlistOnly ? null : 'wishlist', category: null })}
              aria-pressed={wishlistOnly}
              className={cn('flex shrink-0 items-center gap-1.5 px-3.5 py-2.5 text-[0.66rem] font-medium uppercase tracking-[0.2em] transition-colors', wishlistOnly ? 'text-gold' : 'text-charcoal/55 hover:text-espresso')}
            >
              <Heart className={cn('h-3.5 w-3.5', wishlistOnly && 'fill-gold')} strokeWidth={1.4} /> Wishlist ({wishIds.length})
            </button>
          </div>
          <div className="flex items-center gap-3">
            <label className="relative flex flex-1 items-center 2xl:w-60 2xl:flex-none">
              <span className="sr-only">Search the menu</span>
              <Search className="pointer-events-none absolute left-0 h-4 w-4 text-charcoal/45" strokeWidth={1.4} />
              <input
                type="search"
                value={q}
                onChange={(e) => update({ q: e.target.value || null })}
                placeholder="Search flavours…"
                className="w-full border-b border-espresso/15 bg-transparent py-2.5 pl-7 pr-7 text-sm text-espresso placeholder:text-charcoal/40 focus:border-gold focus:outline-none"
              />
              {q && (
                <button onClick={() => update({ q: null })} className="absolute right-0 p-1 text-charcoal/50 hover:text-espresso" aria-label="Clear search">
                  <X className="h-4 w-4" strokeWidth={1.4} />
                </button>
              )}
            </label>
            <label className="shrink-0">
              <span className="sr-only">Sort</span>
              <select
                value={sort}
                onChange={(e) => update({ sort: e.target.value === 'featured' ? null : e.target.value })}
                className="w-[8.5rem] cursor-pointer border-b border-espresso/15 bg-transparent py-2.5 pr-2 text-[0.68rem] sm:w-auto sm:text-xs uppercase tracking-[0.14em] text-espresso focus:border-gold focus:outline-none"
              >
                {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </label>
          </div>
        </div>
      </div>

      <div className="container-luxe py-14 sm:py-20">
        {editorial ? (
          <div className="space-y-24 sm:space-y-32">
            {collections.map((c, ci) => {
              const items = products.filter((p) => p.category === c.slug);
              return (
                <section key={c.slug} aria-labelledby={`h-${c.slug}`} className="grid gap-10 lg:grid-cols-12 lg:gap-14">
                  <Reveal className="lg:col-span-4">
                    <div className="lg:sticky lg:top-48">
                      <p className="font-serif text-lg italic text-gold">0{ci + 1}</p>
                      <h2 id={`h-${c.slug}`} className="mt-2 font-serif text-4xl text-espresso sm:text-5xl">{c.name}</h2>
                      <p className="mt-4 max-w-sm text-sm leading-relaxed text-charcoal/65">{c.description}</p>
                      <button onClick={() => update({ category: c.slug })} className="mt-6 text-[0.64rem] font-medium uppercase tracking-[0.24em] text-espresso">
                        <span className="link-underline">View collection only</span>
                      </button>
                    </div>
                  </Reveal>
                  <div className="grid grid-cols-1 gap-x-6 gap-y-14 min-[480px]:grid-cols-2 lg:col-span-8">
                    {items.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          <>
            <p className="mb-10 text-xs uppercase tracking-[0.2em] text-charcoal/50" aria-live="polite">
              {filtered.length} {filtered.length === 1 ? 'creation' : 'creations'}{q && <> for “{q}”</>}
            </p>
            <AnimatePresence mode="popLayout">
              {filtered.length ? (
                <motion.div key={`${category}${sort}${wishlistOnly}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 gap-x-6 gap-y-14 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
                </motion.div>
              ) : (
                <motion.div key="empty" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-md py-16 text-center">
                  <p className="font-serif text-3xl text-espresso">{wishlistOnly ? 'Nothing saved yet.' : 'Nothing quite matches.'}</p>
                  <p className="mt-3 text-sm text-charcoal/60">
                    {wishlistOnly ? 'Tap the heart on any creation to keep it here.' : 'Try another flavour or browse the full menu.'}
                  </p>
                  <div className="mt-8 flex justify-center">
                    <ButtonLink to="/menu" variant="outline">Browse Everything</ButtonLink>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}

        <Reveal className="mt-28 grid items-center gap-8 bg-beige/60 p-8 sm:p-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Something singular?</p>
            <h2 className="mt-4 font-serif text-4xl">Commission a cake made only for you.</h2>
          </div>
          <div className="flex lg:justify-end">
            <Link to="/custom-cakes" className="text-[0.68rem] font-medium uppercase tracking-[0.24em] text-espresso"><span className="link-underline">Begin a custom cake enquiry →</span></Link>
          </div>
        </Reveal>
      </div>
    </PageTransition>
  );
}
