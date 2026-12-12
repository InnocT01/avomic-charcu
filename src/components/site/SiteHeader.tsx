import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { CartButton } from "./CartDrawer";

const nav = [
  { href: "#maison", label: "Entreprise" },
  { href: "#vision", label: "Vision" },
  { href: "#gammes", label: "Produits" },
  { href: "#boutique", label: "Boutique" },
  { href: "#activites", label: "En images" },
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
        solid || open
          ? "bg-ink/95 py-2.5 shadow-lg backdrop-blur-md"
          : "bg-transparent py-3 sm:py-4 lg:py-6"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 text-ink-foreground sm:gap-6 sm:px-6">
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
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full transition-colors hover:bg-ink-foreground/10 lg:hidden"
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
          className="max-h-[calc(100svh-4rem)] overflow-y-auto px-4 pb-5 pt-3 text-ink-foreground motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-top-2 motion-safe:duration-200 sm:px-6 lg:hidden"
          aria-label="Navigation mobile"
        >
          <div className="flex flex-col gap-1">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center border-b border-ink-foreground/10 py-3 font-display text-xl sm:text-2xl"
              >
                {n.label}
              </a>
            ))}
          </div>
          <a
            href="#partenariats"
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.12em] text-primary-foreground sm:mt-5 sm:px-6 sm:tracking-[0.2em]"
          >
            Devenir partenaire
          </a>
        </nav>
      )}
    </header>
  );
}
