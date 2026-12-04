import { useCallback } from 'react';
import { useCart } from '@/store/cart';
import { useUI } from '@/store/ui';
import type { Product } from '@/data/products';

export function useAddToCart() {
  const add = useCart((s) => s.add);
  const toast = useUI((s) => s.toast);
  return useCallback(
    (product: Product, size?: string, qty = 1) => {
      add(product, size, qty);
      const label = size ?? product.sizes[0].label;
      toast('Added to your bag', `${qty} × ${product.name} · ${label}`, true);
    },
    [add, toast],
  );
}
