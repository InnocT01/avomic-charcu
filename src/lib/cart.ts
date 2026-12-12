import { useSyncExternalStore } from "react";
import { formatUSD, shopProducts, type ShopProduct } from "@/lib/catalogue";

export { shopProducts } from "@/lib/catalogue";

export type Cart = Record<string, number>;

export function cartTotal(cart: Cart, products: ShopProduct[] = shopProducts): number {
  return products.reduce((sum, p) => sum + p.price * (cart[p.id] ?? 0), 0);
}

export function cartCount(cart: Cart): number {
  return Object.values(cart).reduce((a, b) => a + b, 0);
}

export function orderMessage(cart: Cart): string {
  const lines = shopProducts
    .filter((p) => (cart[p.id] ?? 0) > 0)
    .map((p) => `- ${p.name} x${cart[p.id]} : ${formatUSD(p.price * (cart[p.id] ?? 0))}`);
  return `Bonjour AVOMIC, je souhaite commander :\n${lines.join("\n")}\nTotal : ${formatUSD(cartTotal(cart))}`;
}

let state: Cart = {};
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function setQty(id: string, qty: number) {
  const next = { ...state };
  if (qty <= 0) delete next[id];
  else next[id] = qty;
  state = next;
  emit();
}
export const addToCart = (id: string) => setQty(id, (state[id] ?? 0) + 1);
export const clearCart = () => {
  state = {};
  emit();
};

const empty: Cart = {};
export function useCart(): Cart {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
    () => empty,
  );
}

let open = false;
const openListeners = new Set<() => void>();
export function setCartOpen(v: boolean) {
  open = v;
  openListeners.forEach((l) => l());
}
export function useCartOpen(): boolean {
  return useSyncExternalStore(
    (l) => {
      openListeners.add(l);
      return () => openListeners.delete(l);
    },
    () => open,
    () => false,
  );
}
