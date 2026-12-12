const photos = [
  {
    src: "/images/assortiment-maison.jpg",
    alt: "Assortiment de saucisses et de fromages AVOMIC",
    label: "Saucisses et fromages",
  },
  {
    src: "/images/saucisses-pesee.jpg",
    alt: "Saucisses AVOMIC présentées sur une balance",
    label: "Saucisses",
  },
  {
    src: "/images/produits-emballes.jpg",
    alt: "Produits AVOMIC emballés",
    label: "Produits emballés",
  },
  {
    src: "/images/saucisses-sous-vide.jpg",
    alt: "Saucisses AVOMIC emballées sous vide",
    label: "Charcuterie",
  },
  {
    src: "/images/meules-fromage.jpg",
    alt: "Fromages AVOMIC emballés sous vide",
    label: "Fromagerie",
  },
];

export function ActivitiesSection() {
  const loop = [...photos, ...photos];
  return (
    <section id="activites" className="scroll-mt-24 overflow-hidden bg-ink py-20 text-ink-foreground sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-accent">Nos produits</p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
          AVOMIC en images
        </h2>
        <p className="mt-5 max-w-xl leading-relaxed opacity-80">
          Découvrez les produits charcutiers et fromagers de nos gammes.
        </p>
      </div>
      <div className="group mt-12 flex w-max gap-5 marquee hover:[animation-play-state:paused]">
        {loop.map((p, i) => (
          <figure key={i} className="relative w-72 shrink-0 overflow-hidden rounded-sm sm:w-96" aria-hidden={i >= photos.length}>
            <img src={p.src} alt={i >= photos.length ? "" : p.alt} loading="lazy" className="aspect-[4/5] w-full object-cover" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/90 to-transparent p-5 font-display text-2xl">
              {p.label}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
