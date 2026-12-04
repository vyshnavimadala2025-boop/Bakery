import { useEffect } from 'react';

export function useEscape(active: boolean, onEscape: () => void) {
  useEffect(() => {
    if (!active) return;
    const on = (e: KeyboardEvent) => e.key === 'Escape' && onEscape();
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, [active, onEscape]);
}
