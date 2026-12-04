import { useEffect } from 'react';

let locks = 0;

/** Ref-counted body scroll lock so stacked overlays don't fight each other. */
export function useLockBody(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    locks += 1;
    document.body.style.overflow = 'hidden';
    return () => {
      locks = Math.max(0, locks - 1);
      if (locks === 0) document.body.style.overflow = '';
    };
  }, [locked]);
}
