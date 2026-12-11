import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const nav = [
  { href: "#maison", label: "La Maison" },
  { href: "#gammes", label: "Nos gammes" },
  { href: "#savoir-faire", label: "Savoir-faire" },
  { href: "#professionnels", label: "Professionnels" },
  { href: "#investir", label: "Investir" },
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
        <a href="#top" className="flex shrink-0 flex-col leading-none">
          <span className="font-display text-3xl font-semibold tracking-wide">AVOMIC</span>
          <span className="text-[10px] uppercase tracking-[0.35em] text-accent">Charcu Start RDC</span>
        </a>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navigation principale">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-xs font-medium uppercase tracking-[0.2em] opacity-85 transition hover:text-accent hover:opacity-100">
              {n.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="hidden rounded-full bg-primary px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground transition hover:bg-primary/85 lg:inline-flex">
          Commander
        </a>
        <button type="button" className="lg:hidden" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} onClick={() => setOpen(!open)}>
          {open ? <X className="size-7" /> : <Menu className="size-7" />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-1 px-6 pb-6 pt-4 text-ink-foreground lg:hidden" aria-label="Navigation mobile">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b border-ink-foreground/10 py-3 font-display text-2xl">
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
