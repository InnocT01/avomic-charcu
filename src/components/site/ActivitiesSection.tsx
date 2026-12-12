import a1 from "@/assets/activites/stand-exposition.jpg.asset.json";
import a2 from "@/assets/activites/face-aux-clients.jpg.asset.json";
import a3 from "@/assets/activites/clients-degustation.jpg.asset.json";
import a4 from "@/assets/activites/saucisses-presentees.jpg.asset.json";
import a5 from "@/assets/activites/livraison.jpg.asset.json";
import a6 from "@/assets/activites/saucisses-croustillantes.jpg.asset.json";
import a7 from "@/assets/activites/notre-store.jpg.asset.json";

const photos = [
  { src: a1.url, alt: "Stand AVOMIC Charcu lors d'une exposition", label: "Exposition" },
  { src: a2.url, alt: "L'équipe AVOMIC face aux clients", label: "Rencontres clients" },
  { src: a3.url, alt: "Des clients goûtent les produits AVOMIC", label: "Dégustation" },
  { src: a4.url, alt: "Saucisses AVOMIC présentées sur le stand", label: "Nos produits" },
  { src: a5.url, alt: "Livraison des produits AVOMIC", label: "Livraison" },
  { src: a6.url, alt: "Saucisses croustillantes AVOMIC", label: "Saveurs" },
  { src: a7.url, alt: "La boutique AVOMIC et ses vitrines réfrigérées de saucisses", label: "Notre boutique" },
];

export function ActivitiesSection() {
  const loop = [...photos, ...photos];
  return (
    <section id="activites" className="scroll-mt-24 overflow-hidden bg-ink py-20 text-ink-foreground sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-accent">Sur le terrain</p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
          AVOMIC Charcu en activités
        </h2>
        <p className="mt-5 max-w-xl leading-relaxed opacity-80">
          Expositions, dégustations, rencontres avec nos clients et livraisons : nous allons à votre rencontre.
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
