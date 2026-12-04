import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { useLocation, useRoutes, type RouteObject } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { QuickViewModal } from '@/components/QuickViewModal';
import { ToastStack } from '@/components/ToastStack';
import { Loader } from '@/components/Loader';
import { ScrollManager } from '@/components/ScrollManager';

const LOADER_KEY = 'maison-eleve-intro-seen';

export function RootLayout({ routes }: { routes: RouteObject[] }) {
  const location = useLocation();
  const element = useRoutes(routes, location);
  // Branded loader plays once per browser session
  const [loading, setLoading] = useState(() => {
    try {
      return sessionStorage.getItem(LOADER_KEY) !== '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!loading) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = window.setTimeout(() => {
      setLoading(false);
      try { sessionStorage.setItem(LOADER_KEY, '1'); } catch { /* ignore */ }
    }, reduced ? 300 : 2100);
    return () => window.clearTimeout(t);
  }, [loading]);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-espresso focus:px-4 focus:py-2 focus:text-ivory">Skip to content</a>
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>
      <ScrollManager />
      <Navbar />
      <AnimatePresence mode="wait" initial={false}>
        <div key={location.pathname}>{element}</div>
      </AnimatePresence>
      <Footer />
      <CartDrawer />
      <QuickViewModal />
      <ToastStack />
    </MotionConfig>
  );
}
