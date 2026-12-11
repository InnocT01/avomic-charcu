import { useState } from "react";
import { charcuterie, fromagerie } from "@/lib/catalogue";
import saucisses from "@/assets/saucisses-sous-vide.jpg.asset.json";
import fromages from "@/assets/fromages-meules.png.asset.json";

const ranges = {
  charcuterie: { title: "Charcuterie fine & fumée", intro: "Des viandes locales hachées, malaxées à froid, embossées puis fumées lentement.", items: charcuterie, img: saucisses.url, alt: "Saucisses fumées AVOMIC sous vide sur planche en bois" },
  fromagerie: { title: "Fromagerie artisanale", intro: "Du lait naturel transformé dans notre cuve de 100 litres, pressé et affiné avec patience.", items: fromagerie, img: fromages.url, alt: "Meules de fromage pressé AVOMIC sous vide" },
} as const;

type Key = keyof typeof ranges;
const keys: Key[] = ["charcuterie", "fromagerie"];

export function ProductRange() {
  const [tab, setTab] = useState<Key>("charcuterie");
  const r = ranges[tab];
  return (
    <section id="gammes" className="bg-background py-28">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary">Nos gammes</p>
        <div className="mt-4 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <h2 className="max-w-2xl font-display text-5xl leading-[1.05] md:text-6xl">Le goût authentique du terroir congolais</h2>
          <div className="flex gap-2 rounded-full border border-border p-1" role="tablist">
            {keys.map((k) => (
              <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
                className={`rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] transition ${tab === k ? "bg-ink text-ink-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                {k === "charcuterie" ? "Charcuterie" : "Fromagerie"}
              </button>
            ))}
          </div>
        </div>

        <div key={tab} className="reveal mt-14 grid gap-12 lg:grid-cols-[1.05fr_1fr]">
          <div className="relative overflow-hidden rounded-sm">
            <img src={r.img} alt={r.alt} loading="lazy" className="aspect-[4/5] w-full object-cover lg:aspect-auto lg:h-full" />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/90 to-transparent p-8 text-ink-foreground">
              <h3 className="font-display text-4xl">{r.title}</h3>
              <p className="mt-2 max-w-md text-sm opacity-85">{r.intro}</p>
            </div>
          </div>
          <ul className="divide-y divide-border border-y border-border">
            {r.items.map((p, i) => (
              <li key={p.name} className="group grid grid-cols-[auto_minmax(0,1fr)] gap-6 py-8">
                <span className="font-display text-2xl text-accent">0{i + 1}</span>
                <div className="min-w-0">
                  <h4 className="font-display text-3xl transition group-hover:text-primary">{p.name}</h4>
                  <p className="mt-2 text-muted-foreground">{p.description}</p>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-foreground/70">{p.pack}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
