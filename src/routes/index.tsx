import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, Clock, MapPin, Phone, Mail, MessageCircle, Snowflake, Flame, Package, Truck, Store, Hotel, ShoppingCart } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { ProductRange } from "@/components/site/ProductRange";
import { allocation, contact } from "@/lib/catalogue";
import planche from "@/assets/planche-degustation.jpeg.asset.json";
import gamme from "@/assets/gamme-marque.png.asset.json";
import exposes from "@/assets/produits-exposes.jpeg.asset.json";
import pesee from "@/assets/saucisses-pesee.png.asset.json";
import demande from "@/assets/demande-marche.jpeg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AVOMIC Charcu Start RDC — Charcuterie fine & fromagerie artisanale" },
      { name: "description", content: "Saucisses fumées, jambon cuit et fromages affinés, produits localement à Kinshasa et Lubumbashi. Boutique, HORECA et supermarchés." },
      { property: "og:title", content: "AVOMIC Charcu Start RDC" },
      { property: "og:description", content: "Charcuterie fine et fromagerie artisanale made in RDC." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const engagements = [
  { icon: Flame, title: "Transformation locale maîtrisée", text: "Hachage, malaxage à froid, embossage, fumage et cuve de fromagerie de 100 litres." },
  { icon: Snowflake, title: "Chaîne du froid continue", text: "Conservation stricte entre 0 °C et -18 °C, soutenue par une autonomie énergétique hybride." },
  { icon: Package, title: "Conditionnement professionnel", text: "Emballage sous vide et étiquetage individuel : fraîcheur, sécurité et mise en rayon facile." },
  { icon: Truck, title: "Approvisionnement flexible", text: "Du détail en boutique aux commandes groupées B2B, des formats pour chaque besoin." },
];

const canaux = [
  { icon: Store, title: "Boutique", text: "Accueil des particuliers et commandes à emporter à Lubumbashi, secteur Golf / centre-ville." },
  { icon: Hotel, title: "Hôtels, restaurants & traiteurs", text: "Livraisons hebdomadaires programmées et tarifs préférentiels sur volume." },
  { icon: ShoppingCart, title: "Supermarchés & épiceries fines", text: "Produits préemballés sous vide avec code-barres, DLC et traçabilité par lot." },
];

const fmt = (n: number) => n.toLocaleString("fr-FR").replace(/\u202f|\u00a0/g, " ");

function Eyebrow({ children, light }: { children: string; light?: boolean }) {
  return <p className={`text-xs font-semibold uppercase tracking-[0.35em] ${light ? "text-accent" : "text-primary"}`}>{children}</p>;
}

function Index() {
  return (
    <div id="top" className="bg-background text-foreground">
      <SiteHeader />

      {/* Ouverture plein écran */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink text-ink-foreground">
        <img src={planche.url} alt="Planche de saucisses fumées et fromages affinés AVOMIC" fetchPriority="high" className="hero-zoom absolute inset-0 size-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/40 to-ink/30" />
        <div className="relative mx-auto w-full max-w-7xl px-6 pb-36 pt-40">
          <p className="reveal text-xs font-semibold uppercase tracking-[0.4em] text-accent">Kinshasa · Lubumbashi · RDC</p>
          <h1 className="reveal mt-6 max-w-4xl font-display text-6xl font-medium leading-[0.95] md:text-8xl lg:text-9xl" style={{ animationDelay: "120ms" }}>
            L'art de la charcuterie, <em className="text-accent">le cœur</em> du Congo.
          </h1>
          <p className="reveal mt-8 max-w-xl text-lg opacity-85" style={{ animationDelay: "240ms" }}>
            Saucisses fumées, jambon cuit et fromages affinés, nés de viandes et de lait locaux, sous vide et traçables.
          </p>
          <div className="reveal mt-10 flex flex-wrap gap-4" style={{ animationDelay: "360ms" }}>
            <a href="#gammes" className="rounded-full bg-primary px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-primary-foreground transition hover:bg-primary/85">Découvrir nos gammes</a>
            <a href="#contact" className="rounded-full border border-ink-foreground/40 px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] transition hover:border-accent hover:text-accent">Passer commande</a>
          </div>
        </div>
        <a href="#infos" aria-label="Défiler vers le bas" className="absolute bottom-28 right-8 hidden animate-bounce md:block"><ArrowDown className="size-6 text-accent" /></a>
      </section>

      {/* Bandeau d'infos pratiques */}
      <section id="infos" className="relative z-10 mx-auto -mt-20 max-w-6xl px-6">
        <div className="grid divide-y divide-border bg-card shadow-2xl md:grid-cols-3 md:divide-x md:divide-y-0">
          {[
            { icon: Clock, k: "Horaires", v: contact.hours },
            { icon: MapPin, k: "Nos sites", v: "Gombe (Kinshasa) · Golf (Lubumbashi)" },
            { icon: Truck, k: "Professionnels", v: "Livraison B2B sur réservation" },
          ].map((i) => (
            <div key={i.k} className="flex items-center gap-4 p-7">
              <i.icon className="size-7 shrink-0 text-primary" />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">{i.k}</p>
                <p className="mt-1 font-display text-xl">{i.v}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* La maison */}
      <section id="maison" className="py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
          <div>
            <Eyebrow>La Maison</Eyebrow>
            <h2 className="mt-4 font-display text-5xl leading-[1.05] md:text-6xl">Une alternative fraîche et traçable aux produits importés</h2>
            <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
              Fondée et dirigée par <strong className="text-foreground">Terry Sangana</strong>, AVOMIC Charcu Start RDC transforme les viandes locales en saucisses de plusieurs gammes, et le lait naturel en fromages. Nous servons les ménages urbains, les hôtels, les restaurants et les supermarchés avec des produits conformes aux normes d'hygiène et de conservation.
            </p>
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-8">
              {[["100 L", "cuve de fromagerie"], ["-18 °C", "chaîne du froid"], ["2", "villes servies"]].map(([n, l]) => (
                <div key={l}><p className="font-display text-4xl text-primary md:text-5xl">{n}</p><p className="mt-1 text-xs uppercase tracking-[0.15em] text-muted-foreground">{l}</p></div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img src={gamme.url} alt="Fromage AVOMIC et saucisses fumées dans leur emballage de marque" loading="lazy" className="w-full rounded-sm object-cover shadow-2xl" />
            <div className="absolute -bottom-8 -left-6 hidden bg-primary px-8 py-6 text-primary-foreground md:block">
              <p className="font-display text-3xl italic">« Le goût authentique du terroir »</p>
            </div>
          </div>
        </div>
      </section>

      <ProductRange />

      {/* Savoir-faire */}
      <section id="savoir-faire" className="bg-ink py-28 text-ink-foreground">
        <div className="mx-auto max-w-7xl px-6">
          <Eyebrow light>Engagements qualité & savoir-faire</Eyebrow>
          <h2 className="mt-4 max-w-3xl font-display text-5xl leading-[1.05] md:text-6xl">De l'atelier inox à votre table, sans rupture</h2>
          <div className="mt-16 grid gap-px bg-ink-foreground/10 sm:grid-cols-2 lg:grid-cols-4">
            {engagements.map((e) => (
              <div key={e.title} className="bg-ink p-8 transition hover:bg-ink-foreground/5">
                <e.icon className="size-9 text-accent" />
                <h3 className="mt-6 font-display text-2xl">{e.title}</h3>
                <p className="mt-3 text-sm leading-relaxed opacity-75">{e.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            <img src={pesee.url} alt="Sachet de saucisses fumées AVOMIC de 400 g pesé sur balance" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            <img src={exposes.url} alt="Saucisses et fromages AVOMIC exposés sur bois" loading="lazy" className="aspect-[4/5] w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Professionnels */}
      <section id="professionnels" className="py-28">
        <div className="mx-auto max-w-7xl px-6">
          <Eyebrow>Distribution</Eyebrow>
          <h2 className="mt-4 max-w-3xl font-display text-5xl leading-[1.05] md:text-6xl">Particuliers comme professionnels, un circuit pour chacun</h2>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {canaux.map((c) => (
              <div key={c.title} className="group border-t-2 border-foreground pt-8 transition hover:border-primary">
                <c.icon className="size-8 text-primary" />
                <h3 className="mt-6 font-display text-3xl">{c.title}</h3>
                <p className="mt-3 text-muted-foreground">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marché */}
      <section className="bg-secondary py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <Eyebrow>Étude d'opportunité 2024–2025</Eyebrow>
            <h2 className="mt-4 font-display text-5xl leading-[1.05] md:text-6xl">Lubumbashi en tête de la demande</h2>
            <div className="mt-12 space-y-6">
              {[["Lubumbashi", 53, "Marché prioritaire & ancrage Katanga"], ["Kinshasa", 29.7, "Capitale & grand volume de distribution"], ["Kasaï", 9.3, "Zone d'expansion commerciale"]].map(([city, pct, note]) => (
                <div key={String(city)}>
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="font-display text-2xl">{city} <span className="text-sm text-muted-foreground">— {note}</span></p>
                    <p className="font-display text-3xl text-primary">{String(pct).replace(".", ",")} %</p>
                  </div>
                  <div className="mt-2 h-1.5 bg-border"><div className="h-full bg-primary" style={{ width: `${Number(pct)}%` }} /></div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted-foreground">Total : 92 % de la demande ciblée.</p>
          </div>
          <img src={demande.url} alt="Infographie de la demande par ville : Lubumbashi 53 %, Kinshasa 29,7 %, Kasaï 9,3 %" loading="lazy" className="mx-auto max-h-[640px] w-auto shadow-xl" />
        </div>
      </section>

      {/* Investir */}
      <section id="investir" className="bg-ink py-28 text-ink-foreground">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <Eyebrow light>Investir avec nous</Eyebrow>
              <h2 className="mt-4 font-display text-5xl leading-[1.05] md:text-6xl">Un plan clé en main</h2>
              <div className="mt-10 flex gap-10">
                <div><p className="font-display text-6xl text-accent">65 000 $</p><p className="mt-1 text-xs uppercase tracking-[0.2em] opacity-70">investissement initial</p></div>
                <div><p className="font-display text-6xl text-accent">22 mois</p><p className="mt-1 text-xs uppercase tracking-[0.2em] opacity-70">retour estimé</p></div>
              </div>
              <p className="mt-10 leading-relaxed opacity-75">Un modèle hybride B2B & B2C : contrats récurrents avec l'HORECA et la grande distribution, ventes directes à forte marge en boutique, et partenariats directs avec les éleveurs et producteurs laitiers locaux.</p>
            </div>
            <ul className="divide-y divide-ink-foreground/10 border-y border-ink-foreground/10">
              {allocation.map((a) => (
                <li key={a.label} className="py-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl">{a.label}</h3>
                    <p className="shrink-0 font-display text-2xl text-accent">{fmt(a.usd)} $</p>
                  </div>
                  <p className="mt-1 text-sm opacity-65">{a.detail}</p>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="h-1 flex-1 bg-ink-foreground/10"><div className="h-full bg-accent" style={{ width: `${a.pct * 3.5}%` }} /></div>
                    <span className="w-14 text-right text-xs opacity-70">{String(a.pct).replace(".", ",")} %</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-28">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <Eyebrow>Contact & commandes</Eyebrow>
          <h2 className="mt-4 font-display text-5xl leading-[1.05] md:text-7xl">Goûtez la différence locale</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">Une commande, un partenariat HORECA ou un projet d'investissement ? Terry Sangana vous répond directement.</p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] text-primary-foreground transition hover:bg-primary/85"><MessageCircle className="size-4" /> WhatsApp</a>
            <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-3 rounded-full border border-foreground px-8 py-4 text-xs font-semibold uppercase tracking-[0.25em] transition hover:border-primary hover:text-primary"><Mail className="size-4" /> E-mail</a>
          </div>
          <div className="mt-16 grid gap-px bg-border text-left sm:grid-cols-3">
            <div className="bg-background p-8"><Phone className="size-6 text-primary" /><p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">Téléphone</p>{contact.phones.map((p) => <a key={p} href={`tel:${p}`} className="mt-1 block font-display text-2xl hover:text-primary">{p}</a>)}</div>
            <div className="bg-background p-8"><Mail className="size-6 text-primary" /><p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">E-mail</p><a href={`mailto:${contact.email}`} className="mt-1 block break-all font-display text-xl hover:text-primary">{contact.email}</a></div>
            <div className="bg-background p-8"><MapPin className="size-6 text-primary" /><p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">Adresses</p><p className="mt-1 font-display text-xl">Kinshasa (Gombe)<br />Lubumbashi (Quartier Golf)</p></div>
          </div>
        </div>
      </section>

      <footer className="bg-ink py-14 text-ink-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
          <div className="text-center md:text-left">
            <p className="font-display text-3xl">AVOMIC</p>
            <p className="text-[10px] uppercase tracking-[0.35em] text-accent">Charcu Start RDC</p>
          </div>
          <p className="text-sm opacity-60">© {2026} AVOMIC Charcu Start RDC · Charcuterie fine & fromagerie artisanale · RDC</p>
        </div>
      </footer>
    </div>
  );
}
