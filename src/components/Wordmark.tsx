import { Link } from 'react-router-dom';
import { brand } from '@/config/brand';
import { cn } from '@/utils/format';

/**
 * Typographic logo. To use an image logo instead, set `brand.logoImage`
 * in src/config/brand.ts to an imported image (see README).
 */
export function Wordmark({ light = false, className, size = 'md' }: { light?: boolean; className?: string; size?: 'sm' | 'md' | 'lg' }) {
  const sizes = { sm: 'text-lg', md: 'text-xl sm:text-2xl', lg: 'text-4xl sm:text-5xl' };
  return (
    <Link to="/" aria-label={`${brand.name} — home`} className={cn('inline-flex flex-col items-center leading-none', className)}>
      {brand.logoImage ? (
        <img src={brand.logoImage} alt={brand.name} className="h-10 w-auto" />
      ) : (
        <>
          <span className={cn('font-serif font-medium tracking-[0.28em]', sizes[size], light ? 'text-ivory' : 'text-espresso')}>
            {brand.wordmark.primary}
            <span className={cn('ml-[0.35em]', light ? 'text-champagne' : 'text-gold')}>{brand.wordmark.secondary}</span>
          </span>
          {size !== 'sm' && (
            <span className={cn('mt-1.5 text-[0.5rem] uppercase tracking-[0.5em]', light ? 'text-ivory/60' : 'text-charcoal/50')}>
              {brand.descriptor}
            </span>
          )}
        </>
      )}
    </Link>
  );
}
