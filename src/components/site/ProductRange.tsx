import { useState } from "react";
import { charcuterie, contact, fromagerie, productPrices } from "@/lib/catalogue";

const ranges = {
  charcuterie: {
    title: "Charcuterie pour vos repas et vos approvisionnements.",
    description:
      "Saucisses, merguez, jambons et autres spécialités disponibles au catalogue. Contactez AVOMIC pour connaître les références proposées.",
    photoLabel: "Charcuterie",
    image: "/images/saucisses-sous-vide.jpg",
    imageAlt: "Saucisses AVOMIC emballées sous vide sur une planche en bois",
    items: charcuterie,
    prices: productPrices.charcuterie,
  },
  fromagerie: {
    title: "Des fromages issus de la gamme AVOMIC.",
    description:
      "La gamme fromagère complète l'offre charcutière d'AVOMIC. Contactez-nous pour connaître les variétés disponibles.",
    photoLabel: "Fromages",
    image: "/images/meules-fromage.jpg",
    imageAlt: "Meules de fromage AVOMIC emballées sous vide",
    items: fromagerie,
    prices: productPrices.fromagerie,
  },
} as const;

type Key = keyof typeof ranges;
const keys: Key[] = ["charcuterie", "fromagerie"];

export function ProductRange() {
  const [tab, setTab] = useState<Key>("charcuterie");
  const r = ranges[tab];
  return (
    <section id="gammes" className="scroll-mt-20 bg-background py-14 sm:scroll-mt-24 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary">Nos gammes</p>
        <div className="mt-4 flex flex-col justify-between gap-5 lg:flex-row lg:items-end lg:gap-8">
          <h2 className="max-w-3xl font-display text-balance text-3xl leading-[1.05] sm:text-4xl lg:text-5xl">
            Deux gammes locales pour vos repas et vos approvisionnements.
          </h2>
          <p className="order-2 max-w-xl leading-relaxed text-muted-foreground lg:order-none">
            Charcuterie et fromagerie : des produits AVOMIC pour les particuliers et les
            professionnels.
          </p>
          <div
            className="order-1 flex w-full gap-1 rounded-full border border-border p-1 sm:gap-2 lg:order-none lg:w-auto"
            role="tablist"
            aria-label="Choisir une gamme"
          >
            {keys.map((k) => (
              <button
                key={k}
                id={`tab-${k}`}
                type="button"
                role="tab"
                aria-controls="range-panel"
                aria-selected={tab === k}
                onClick={() => setTab(k)}
                className={`min-h-12 flex-1 rounded-full px-3 py-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] transition sm:flex-none sm:px-6 sm:text-xs sm:tracking-[0.2em] ${tab === k ? "bg-ink text-ink-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {k === "charcuterie" ? "Charcuterie" : "Fromagerie"}
              </button>
            ))}
          </div>
        </div>

        <div
          key={tab}
          id="range-panel"
          role="tabpanel"
          aria-labelledby={`tab-${tab}`}
          className="reveal mt-8 grid gap-6 sm:mt-14 sm:gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12"
        >
          <div className="photo-depth group relative overflow-hidden rounded-sm">
            <img
              src={r.image}
              alt={r.imageAlt}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover sm:aspect-[4/5] lg:aspect-auto lg:h-full"
            />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/90 to-transparent p-5 text-ink-foreground sm:p-8">
              <p className="font-display text-3xl sm:text-4xl">{r.photoLabel}</p>
            </div>
          </div>
          <div className="flex flex-col justify-center">
            <h3 className="font-display text-3xl leading-tight sm:text-4xl">{r.title}</h3>
            <p className="mt-5 leading-relaxed text-muted-foreground">{r.description}</p>
            <div className="mt-6 rounded-sm bg-secondary p-4 sm:p-5">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Formats et prix
              </h4>
              <dl className="mt-2 divide-y divide-border">
                {r.prices.map((option) => (
                  <div
                    key={option.label}
                    className="flex items-center justify-between gap-3 py-3"
                  >
                    <dt className="text-sm leading-relaxed text-foreground">{option.label}</dt>
                    <dd className="shrink-0 font-semibold text-primary">{option.price}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <ul className="mt-6 divide-y divide-border border-y border-border">
              {r.items.map((p, i) => (
                <li key={p.name} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 py-4 sm:gap-6">
                  <span className="font-display text-xl text-accent sm:text-2xl">0{i + 1}</span>
                  <h4 className="font-display text-xl sm:text-2xl">{p.name}</h4>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <a
          href={`https://wa.me/${contact.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:mt-8 sm:w-auto sm:px-8 sm:tracking-[0.18em]"
        >
          Passer une commande
        </a>
      </div>
    </section>
  );
}
