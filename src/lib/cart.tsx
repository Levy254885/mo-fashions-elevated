import { createContext, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from "react";
import type { Product } from "./products";
import { useStore } from "./store";

export type CartItem = {
  id: string;
  qty: number;
  size?: string;
};

type State = { items: CartItem[] };
type Action =
  | { type: "add"; id: string; size?: string; qty?: number }
  | { type: "remove"; id: string; size?: string }
  | { type: "setQty"; id: string; size?: string; qty: number }
  | { type: "clear" }
  | { type: "hydrate"; state: State };

const key = (i: { id: string; size?: string }) => `${i.id}::${i.size ?? ""}`;

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "hydrate":
      return action.state;
    case "clear":
      return { items: [] };
    case "add": {
      const k = key({ id: action.id, size: action.size });
      const existing = state.items.find((i) => key(i) === k);
      const qty = action.qty ?? 1;
      if (existing) {
        return {
          items: state.items.map((i) =>
            key(i) === k ? { ...i, qty: i.qty + qty } : i
          ),
        };
      }
      return { items: [...state.items, { id: action.id, size: action.size, qty }] };
    }
    case "remove":
      return { items: state.items.filter((i) => key(i) !== key(action)) };
    case "setQty":
      return {
        items: state.items
          .map((i) => (key(i) === key(action) ? { ...i, qty: Math.max(1, action.qty) } : i))
          .filter((i) => i.qty > 0),
      };
    default:
      return state;
  }
}

type Ctx = {
  items: CartItem[];
  detailed: Array<CartItem & { product: Product }>;
  count: number;
  subtotal: number;
  add: (id: string, opts?: { size?: string; qty?: number }) => void;
  remove: (id: string, size?: string) => void;
  setQty: (id: string, qty: number, size?: string) => void;
  clear: () => void;
  isOpen: boolean;
  setOpen: (v: boolean) => void;
};

const CartCtx = createContext<Ctx | null>(null);
const STORAGE_KEY = "mo_cart_v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { items: [] });
  const [isOpen, setOpen] = useState(false);
  const { products } = useStore();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) dispatch({ type: "hydrate", state: JSON.parse(raw) });
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }, [state, hydrated]);

  const value = useMemo<Ctx>(() => {
    const detailed = state.items
      .map((i) => {
        const product = products.find((p) => p.id === i.id);
        return product ? { ...i, product } : null;
      })
      .filter(Boolean) as Array<CartItem & { product: Product }>;
    const subtotal = detailed.reduce((s, i) => s + i.product.price * i.qty, 0);
    const count = detailed.reduce((s, i) => s + i.qty, 0);
    return {
      items: state.items,
      detailed,
      subtotal,
      count,
      add: (id, opts) => {
        dispatch({ type: "add", id, size: opts?.size, qty: opts?.qty });
        setOpen(true);
      },
      remove: (id, size) => dispatch({ type: "remove", id, size }),
      setQty: (id, qty, size) => dispatch({ type: "setQty", id, qty, size }),
      clear: () => dispatch({ type: "clear" }),
      isOpen,
      setOpen,
    };
  }, [state, isOpen, products]);

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const ctx = useContext(CartCtx);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export const fmtKsh = (n: number) => `KSh ${n.toLocaleString()}`;
