import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { CartButton } from "./CartDrawer";

const nav = [
  { href: "#maison", label: "Entreprise" },
  { href: "#vision", label: "Vision" },
  { href: "#gammes", label: "Produits" },
  { href: "#boutique", label: "Boutique" },
  { href: "#activites", label: "Activités" },
  { href: "#savoir-faire", label: "Savoir-faire" },
  { href: "#partenariats", label: "Partenariats" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid || open ? "bg-ink/95 py-3 shadow-lg backdrop-blur-md" : "bg-transparent py-6"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 text-ink-foreground">
        <a
          href="#top"
          aria-label="AVOMIC Charcu Start RDC, accueil"
          className="flex shrink-0 overflow-hidden rounded-sm"
        >
          <img src="/avomic-logo.jpg" alt="" className="size-12 object-cover sm:size-14" />
        </a>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navigation principale">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-xs font-medium uppercase tracking-[0.2em] opacity-85 transition hover:text-accent hover:opacity-100"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href="#partenariats"
          className="hidden rounded-full bg-primary px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground transition hover:bg-primary/85 lg:inline-flex"
        >
          Devenir partenaire
        </a>
        <div className="flex items-center gap-2">
        <CartButton />
        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center lg:hidden"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          aria-controls="navigation-mobile"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="size-7" /> : <Menu className="size-7" />}
        </button>
        </div>
      </div>
      {open && (
        <nav
          id="navigation-mobile"
          className="max-h-[calc(100svh-5rem)] overflow-y-auto px-6 pb-6 pt-4 text-ink-foreground lg:hidden"
          aria-label="Navigation mobile"
        >
          <div className="flex flex-col gap-1">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center border-b border-ink-foreground/10 py-3 font-display text-2xl"
              >
                {n.label}
              </a>
            ))}
          </div>
          <a
            href="#partenariats"
            onClick={() => setOpen(false)}
            className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground"
          >
            Devenir partenaire
          </a>
        </nav>
      )}
    </header>
  );
}
