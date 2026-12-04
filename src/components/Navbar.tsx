import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, ShoppingBag, X } from 'lucide-react';
import { Wordmark } from './Wordmark';
import { MobileMenu } from './MobileMenu';
import { navLinks } from '@/data/content';
import { useScrolled } from '@/hooks/useScrolled';
import { useCartCount } from '@/store/cart';
import { useWishlist } from '@/store/wishlist';
import { useUI } from '@/store/ui';
import { cn } from '@/utils/format';
import { theme } from '@/config/theme';

/** Routes whose first section is a dark full-bleed image — nav starts in light text there. */
const DARK_HERO_ROUTES = ['/', '/our-story'];

export function Navbar() {
  const { pathname, hash } = useLocation();
  const scrolled = useScrolled(40);
  const count = useCartCount();
  const wishCount = useWishlist((s) => s.ids.length);
  const { openCart, menuOpen, setMenu, bump } = useUI();
  const overHero = DARK_HERO_ROUTES.includes(pathname) && !scrolled && !menuOpen;

  useEffect(() => setMenu(false), [pathname, hash, setMenu]);

  const isActive = (to: string) => {
    if (to === '/#collections') return pathname === '/' && hash === '#collections';
    if (to === '/') return pathname === '/' && hash !== '#collections';
    if (to === '/menu') return pathname.startsWith('/menu') || pathname.startsWith('/product');
    return pathname.startsWith(to);
  };

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-500 ease-luxe',
          scrolled && !menuOpen ? 'border-b border-espresso/10 bg-ivory/90 backdrop-blur-md' : 'border-b border-transparent bg-transparent',
        )}
      >
        <nav className="container-luxe flex h-[68px] items-center justify-between lg:h-[84px]" aria-label="Primary">
          <button
            className={cn('-ml-2 flex h-11 w-11 items-center justify-center lg:hidden', overHero || menuOpen ? 'text-ivory' : 'text-espresso')}
            onClick={() => setMenu(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X strokeWidth={1.2} className="h-6 w-6" /> : <Menu strokeWidth={1.3} className="h-6 w-6" />}
          </button>

          <div className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0">
            <Wordmark light={overHero || menuOpen} size="sm" />
          </div>

          <ul className="hidden items-center gap-9 lg:flex">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  aria-current={isActive(l.to) ? 'page' : undefined}
                  className={cn(
                    'link-underline text-[0.68rem] font-medium uppercase tracking-[0.24em] transition-colors duration-500',
                    overHero ? 'text-ivory/85 hover:text-ivory' : 'text-charcoal/75 hover:text-espresso',
                  )}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className={cn('-mr-2 flex items-center', overHero || menuOpen ? 'text-ivory' : 'text-espresso')}>
            <Link to="/menu?view=wishlist" className="relative hidden h-11 w-11 items-center justify-center sm:flex" aria-label={`Wishlist, ${wishCount} items`}>
              <Heart strokeWidth={1.3} className="h-[19px] w-[19px]" />
              {wishCount > 0 && <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-gold" />}
            </Link>
            <button onClick={openCart} className="relative flex h-11 w-11 items-center justify-center" aria-label={`Open bag, ${count} items`}>
              <motion.span key={bump} initial={{ scale: 1 }} animate={bump ? { scale: [1, 1.28, 0.92, 1] } : {}} transition={{ duration: 0.55, ease: theme.ease }}>
                <ShoppingBag strokeWidth={1.3} className="h-5 w-5" />
              </motion.span>
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    key={count}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    transition={{ duration: 0.4, ease: theme.ease }}
                    className="absolute right-0.5 top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-gold px-1 text-[0.6rem] font-semibold text-espresso"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </header>
      <MobileMenu />
    </>
  );
}
