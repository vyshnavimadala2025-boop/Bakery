import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, Heart, Plus } from 'lucide-react';
import type { Product } from '@/data/products';
import { getCollection } from '@/data/products';
import { useWishlist } from '@/store/wishlist';
import { useUI } from '@/store/ui';
import { useAddToCart } from '@/hooks/useAddToCart';
import { cn, formatPrice } from '@/utils/format';
import { theme } from '@/config/theme';

export function WishlistButton({ id, name, className }: { id: string; name: string; className?: string }) {
  const active = useWishlist((s) => s.ids.includes(id));
  const toggle = useWishlist((s) => s.toggle);
  const toast = useUI((s) => s.toast);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(id);
        toast(active ? 'Removed from wishlist' : 'Saved to wishlist', name);
      }}
      aria-pressed={active}
      aria-label={active ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
      className={cn('flex h-10 w-10 items-center justify-center rounded-full bg-ivory/90 text-espresso backdrop-blur transition-transform duration-300 hover:scale-105 active:scale-95', className)}
    >
      <motion.span key={String(active)} initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ duration: 0.4, ease: theme.ease }}>
        <Heart className={cn('h-4 w-4', active && 'fill-gold text-gold')} strokeWidth={1.4} />
      </motion.span>
    </button>
  );
}

export function ProductCard({ product, index = 0, aspect = 'aspect-[4/5]' }: { product: Product; index?: number; aspect?: string }) {
  const openQuickView = useUI((s) => s.openQuickView);
  const addToCart = useAddToCart();
  const collection = getCollection(product.category);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, delay: (index % 4) * 0.08, ease: theme.ease }}
      className="group flex flex-col"
    >
      <div className={cn('relative overflow-hidden bg-beige', aspect)}>
        <Link to={`/product/${product.slug}`} aria-label={product.name} className="block h-full w-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-[1400ms] ease-luxe group-hover:scale-[1.06]"
          />
          <span className="pointer-events-none absolute inset-0 bg-espresso/0 transition-colors duration-700 group-hover:bg-espresso/10" />
        </Link>
        {product.badge && (
          <span className="pointer-events-none absolute left-3 top-3 bg-ivory/90 px-2.5 py-1 text-[0.58rem] font-medium uppercase tracking-[0.22em] text-espresso backdrop-blur">
            {product.badge}
          </span>
        )}
        <WishlistButton id={product.id} name={product.name} className="absolute right-3 top-3" />
        {/* Desktop hover actions; always visible on touch */}
        <div className="absolute inset-x-3 bottom-3 flex gap-2 transition-all duration-500 ease-luxe lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100">
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="flex min-h-[44px] flex-1 items-center justify-center gap-2 bg-espresso/95 px-3 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-ivory backdrop-blur transition-colors hover:bg-espresso"
            aria-label={`Add ${product.name} to bag`}
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={1.5} /> Add to Bag
          </button>
          <button
            type="button"
            onClick={() => openQuickView(product.slug)}
            className="flex h-11 w-11 shrink-0 items-center justify-center bg-ivory/95 text-espresso backdrop-blur transition-colors hover:bg-ivory"
            aria-label={`Quick view ${product.name}`}
          >
            <Eye className="h-4 w-4" strokeWidth={1.4} />
          </button>
        </div>
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-baseline justify-between gap-4">
          <p className="eyebrow text-[0.6rem]">{collection?.name}</p>
          <p className="shrink-0 text-sm tabular-nums text-espresso">
            {product.sizes.length > 1 && <span className="mr-1 text-xs text-charcoal/50">from</span>}
            {formatPrice(Math.min(...product.sizes.map((s) => s.price)))}
          </p>
        </div>
        <h3 className="mt-2 font-serif text-[1.45rem] leading-tight text-espresso">
          <Link to={`/product/${product.slug}`} className="transition-colors hover:text-gold">{product.name}</Link>
        </h3>
        <p className="mt-2 text-[0.85rem] leading-relaxed text-charcoal/65">{product.description}</p>
      </div>
    </motion.article>
  );
}
