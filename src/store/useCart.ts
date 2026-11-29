import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getMenuItem } from "@/data/menu";

export interface CartLine {
  id: string;
  qty: number;
}

interface CartState {
  items: CartLine[];
  open: boolean;
  ordered: boolean;
  add: (id: string) => void;
  inc: (id: string) => void;
  dec: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  setOpen: (open: boolean) => void;
  checkout: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      open: false,
      ordered: false,
      add: (id) =>
        set((s) => {
          const found = s.items.find((i) => i.id === id);
          return {
            ordered: false,
            items: found
              ? s.items.map((i) => (i.id === id ? { ...i, qty: Math.min(20, i.qty + 1) } : i))
              : [...s.items, { id, qty: 1 }],
          };
        }),
      inc: (id) =>
        set((s) => ({
          items: s.items.map((i) => (i.id === id ? { ...i, qty: Math.min(20, i.qty + 1) } : i)),
        })),
      dec: (id) =>
        set((s) => ({
          items: s.items
            .map((i) => (i.id === id ? { ...i, qty: i.qty - 1 } : i))
            .filter((i) => i.qty > 0),
        })),
      remove: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      clear: () => set({ items: [] }),
      setOpen: (open) => set({ open, ...(open ? {} : { ordered: false }) }),
      checkout: () => set({ items: [], ordered: true }),
    }),
    { name: "sumy-brew-cart", partialize: (s) => ({ items: s.items }) }
  )
);

export const cartCount = (items: CartLine[]) => items.reduce((n, i) => n + i.qty, 0);
export const cartTotal = (items: CartLine[]) =>
  items.reduce((sum, i) => sum + getMenuItem(i.id).price * i.qty, 0);
