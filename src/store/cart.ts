import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { products, type Product } from '@/data/products';

export interface CartItem {
  key: string; // productId::size
  productId: string;
  size: string;
  unitPrice: number;
  qty: number;
}

interface CartState {
  items: CartItem[];
  add: (product: Product, size?: string, qty?: number) => void;
  remove: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  increment: (key: string) => void;
  decrement: (key: string) => void;
  clear: () => void;
}

export const MAX_QTY = 20;

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (product, size, qty = 1) =>
        set((s) => {
          const chosen = product.sizes.find((x) => x.label === size) ?? product.sizes[0];
          const key = `${product.id}::${chosen.label}`;
          const existing = s.items.find((i) => i.key === key);
          if (existing) {
            return { items: s.items.map((i) => (i.key === key ? { ...i, qty: Math.min(MAX_QTY, i.qty + qty) } : i)) };
          }
          return { items: [...s.items, { key, productId: product.id, size: chosen.label, unitPrice: chosen.price, qty: Math.min(MAX_QTY, qty) }] };
        }),
      remove: (key) => set((s) => ({ items: s.items.filter((i) => i.key !== key) })),
      setQty: (key, qty) =>
        set((s) => ({
          items: qty <= 0 ? s.items.filter((i) => i.key !== key) : s.items.map((i) => (i.key === key ? { ...i, qty: Math.min(MAX_QTY, qty) } : i)),
        })),
      increment: (key) => set((s) => ({ items: s.items.map((i) => (i.key === key ? { ...i, qty: Math.min(MAX_QTY, i.qty + 1) } : i)) })),
      decrement: (key) =>
        set((s) => ({
          items: s.items.flatMap((i) => (i.key !== key ? [i] : i.qty <= 1 ? [] : [{ ...i, qty: i.qty - 1 }])),
        })),
      clear: () => set({ items: [] }),
    }),
    {
      name: 'maison-eleve-cart',
      version: 1,
      storage: createJSONStorage(() => localStorage),
      // Drop items whose product no longer exists in the catalogue
      onRehydrateStorage: () => (state) => {
        if (state) state.items = state.items.filter((i) => products.some((p) => p.id === i.productId));
      },
    },
  ),
);

/** Derived helpers */
export const useCartCount = () => useCart((s) => s.items.reduce((n, i) => n + i.qty, 0));
export const useCartSubtotal = () => useCart((s) => s.items.reduce((n, i) => n + i.qty * i.unitPrice, 0));
export const productFor = (item: CartItem) => products.find((p) => p.id === item.productId);
