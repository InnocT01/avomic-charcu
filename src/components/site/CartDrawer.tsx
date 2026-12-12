import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { contact } from "@/lib/catalogue";
import {
  cartCount,
  cartTotal,
  formatFC,
  orderMessage,
  setCartOpen,
  setQty,
  shopProducts,
  useCart,
  useCartOpen,
} from "@/lib/cart";

export function CartButton() {
  const cart = useCart();
  const n = cartCount(cart);
  return (
    <button
      type="button"
      onClick={() => setCartOpen(true)}
      aria-label={`Ouvrir le panier (${n} article${n > 1 ? "s" : ""})`}
      className="relative inline-flex min-h-11 min-w-11 items-center justify-center"
    >
      <ShoppingBag className="size-6" />
      {n > 0 && (
        <span className="absolute right-0 top-0 grid size-5 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
          {n}
        </span>
      )}
    </button>
  );
}

export function CartDrawer() {
  const open = useCartOpen();
  const cart = useCart();
  if (!open) return null;
  const items = shopProducts.filter((p) => (cart[p.id] ?? 0) > 0);
  const total = cartTotal(cart);
  return (
    <div className="fixed inset-0 z-[60] flex justify-end" role="dialog" aria-modal="true" aria-label="Panier">
      <button
        type="button"
        aria-label="Fermer le panier"
        className="absolute inset-0 bg-ink/60"
        onClick={() => setCartOpen(false)}
      />
      <div className="relative flex h-full w-full max-w-md flex-col bg-background p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-3xl">Votre panier</h2>
          <button type="button" aria-label="Fermer" className="min-h-11 min-w-11" onClick={() => setCartOpen(false)}>
            <X className="mx-auto size-6" />
          </button>
        </div>
        {items.length === 0 ? (
          <p className="mt-8 text-muted-foreground">Votre panier est vide.</p>
        ) : (
          <ul className="mt-6 flex-1 divide-y divide-border overflow-y-auto">
            {items.map((p) => (
              <li key={p.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-4">
                <div className="min-w-0">
                  <p className="font-display text-xl">{p.name}</p>
                  <p className="text-sm text-muted-foreground">{formatFC(p.price)} / unité</p>
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" aria-label="Retirer un" className="grid size-9 place-items-center rounded-full border border-border" onClick={() => setQty(p.id, (cart[p.id] ?? 0) - 1)}>
                    <Minus className="size-4" />
                  </button>
                  <span className="w-6 text-center font-semibold">{cart[p.id]}</span>
                  <button type="button" aria-label="Ajouter un" className="grid size-9 place-items-center rounded-full border border-border" onClick={() => setQty(p.id, (cart[p.id] ?? 0) + 1)}>
                    <Plus className="size-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto border-t border-border pt-5">
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Total</span>
            <span className="font-display text-3xl">{formatFC(total)}</span>
          </div>
          <a
            href={items.length ? `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(orderMessage(cart))}` : undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={items.length === 0}
            className={`mt-5 flex min-h-12 items-center justify-center rounded-full bg-primary px-6 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground ${items.length ? "hover:bg-primary/85" : "pointer-events-none opacity-50"}`}
          >
            Commander sur WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
