import { create } from 'zustand';

export interface Toast {
  id: number;
  title: string;
  message?: string;
}

interface UIState {
  cartOpen: boolean;
  menuOpen: boolean;
  quickViewSlug: string | null;
  toasts: Toast[];
  bump: number;
  openCart: () => void;
  closeCart: () => void;
  setMenu: (open: boolean) => void;
  openQuickView: (slug: string) => void;
  closeQuickView: () => void;
  toast: (title: string, message?: string, bumpBag?: boolean) => void;
  dismissToast: (id: number) => void;
}

let toastId = 0;

export const useUI = create<UIState>()((set, get) => ({
  cartOpen: false,
  menuOpen: false,
  quickViewSlug: null,
  toasts: [],
  bump: 0,
  openCart: () => set({ cartOpen: true, menuOpen: false }),
  closeCart: () => set({ cartOpen: false }),
  setMenu: (open) => set({ menuOpen: open }),
  openQuickView: (slug) => set({ quickViewSlug: slug }),
  closeQuickView: () => set({ quickViewSlug: null }),
  toast: (title, message, bumpBag = false) => {
    const id = ++toastId;
    set((s) => ({ toasts: [...s.toasts.slice(-2), { id, title, message }], bump: bumpBag ? s.bump + 1 : s.bump }));
    window.setTimeout(() => get().dismissToast(id), 3200);
  },
  dismissToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));
