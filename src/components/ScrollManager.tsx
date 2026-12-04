import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Scrolls to top on route change, or to #hash targets once the page has rendered. */
export function ScrollManager() {
  const { pathname, hash, search } = useLocation();
  useEffect(() => {
    if (hash) {
      let tries = 0;
      const seek = () => {
        const el = document.getElementById(hash.slice(1));
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        else if (tries++ < 20) window.setTimeout(seek, 60);
      };
      window.setTimeout(seek, 50);
      return;
    }
    // wait for exit transition before jumping
    const t = window.setTimeout(() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior }), 340);
    return () => window.clearTimeout(t);
  }, [pathname, hash]);
  // search param changes (filters) intentionally do not scroll
  void search;
  return null;
}
