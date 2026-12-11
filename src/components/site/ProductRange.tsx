import { useState } from "react";
import { charcuterie, contact, fromagerie } from "@/lib/catalogue";

const ranges = {
  charcuterie: {
    title: "Charcuterie : des produits de caractère et de savoir-faire.",
    description:
      "Une sélection de préparations charcutières élaborées selon des procédés de transformation adaptés à chaque produit. Notre approche privilégie le travail des matières premières, l'équilibre des assaisonnements, la maîtrise des textures et la régularité des produits finis.",
    photoLabel: "Charcuterie",
    image: "/images/saucisses-sous-vide.jpg",
    imageAlt: "Saucisses AVOMIC emballées sous vide sur une planche en bois",
    items: charcuterie,
  },
  fromagerie: {
    title: "Fromagerie : valoriser le lait par la transformation.",
    description:
      "La transformation laitière représente un segment stratégique de développement de l'industrie alimentaire locale. À travers cette activité, AVOMIC entend participer à la diversification de l'offre fromagère et à la valorisation du potentiel de transformation du lait.",
    photoLabel: "Fromages",
    image: "/images/meules-fromage.jpg",
    imageAlt: "Meules de fromage AVOMIC emballées sous vide",
    items: fromagerie,
  },
} as const;

type Key = keyof typeof ranges;
const keys: Key[] = ["charcuterie", "fromagerie"];

export function ProductRange() {
  const [tab, setTab] = useState<Key>("charcuterie");
  const r = ranges[tab];
  return (
    <section id="gammes" className="scroll-mt-24 bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary">Nos gammes</p>
        <div className="mt-4 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <h2 className="max-w-3xl font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
            Des gammes pensées pour les nouvelles exigences du marché alimentaire.
          </h2>
          <p className="max-w-xl leading-relaxed text-muted-foreground">
            Notre offre s'articule autour de deux univers complémentaires : la charcuterie et la
            fromagerie. Des catégories de produits qui répondent à différents usages culinaires et
            ouvrent des perspectives de commercialisation auprès des particuliers comme des
            professionnels.
          </p>
          <div
            className="flex w-full gap-1 rounded-full border border-border p-1 sm:w-auto sm:gap-2"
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
                className={`min-h-11 flex-1 rounded-full px-3 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] transition sm:flex-none sm:px-6 sm:text-xs sm:tracking-[0.2em] ${tab === k ? "bg-ink text-ink-foreground" : "text-muted-foreground hover:text-foreground"}`}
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
          className="reveal mt-10 grid gap-8 sm:mt-14 sm:gap-12 lg:grid-cols-[1.05fr_1fr]"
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
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-8"
        >
          Passer une commande
        </a>
      </div>
    </section>
  );
}
