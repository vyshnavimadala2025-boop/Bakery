import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface DemoOrder {
  ref: string;
  placedAt: string;
  customer: { name: string; email: string; phone: string };
  address: string;
  deliveryDate: string;
  timeSlot: string;
  paymentMethod: string;
  lines: { name: string; size: string; qty: number; lineTotal: number }[];
  subtotal: number;
  delivery: number;
  total: number;
}

interface OrdersState {
  lastOrder: DemoOrder | null;
  setLastOrder: (o: DemoOrder) => void;
}

/** Demo-only: remembers the last placed demo order (session storage) for the confirmation page. */
export const useOrders = create<OrdersState>()(
  persist((set) => ({ lastOrder: null, setLastOrder: (o) => set({ lastOrder: o }) }), {
    name: 'maison-eleve-last-order',
    storage: createJSONStorage(() => sessionStorage),
  }),
);
