import { ShoppingBag } from "lucide-react";
import { addToCart, formatFC, setCartOpen, shopProducts } from "@/lib/cart";

const images: Record<string, string> = {
  "saucisses-fumees": "/images/saucisses-sous-vide.jpg",
  "fromage-boule": "/images/meules-fromage.jpg",
};

export function ShopSection() {
  return (
    <section id="boutique" className="scroll-mt-24 bg-secondary py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary">Boutique</p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
          Remplissez votre panier.
        </h2>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {shopProducts.map((p) => (
            <article key={p.id} className="photo-depth overflow-hidden rounded-sm bg-card">
              <img src={images[p.id]} alt={p.name} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 p-6">
                <div className="min-w-0">
                  <h3 className="font-display text-3xl">{p.name}</h3>
                  <p className="mt-1 text-xl font-semibold text-primary">{formatFC(p.price)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    addToCart(p.id);
                    setCartOpen(true);
                  }}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-5 text-xs font-semibold uppercase tracking-[0.15em] text-ink-foreground hover:bg-primary"
                >
                  <ShoppingBag className="size-4" /> Ajouter
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
