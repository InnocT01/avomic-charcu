import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  Clock,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Snowflake,
  Flame,
  Package,
  Truck,
  Store,
  Hotel,
  ShoppingCart,
} from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { ProductRange } from "@/components/site/ProductRange";
import { contact } from "@/lib/catalogue";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AVOMIC Charcu Start RDC — Charcuterie fine & fromagerie artisanale" },
      {
        name: "description",
        content:
          "Saucisses fumées, jambon cuit et fromages affinés, produits localement à Kinshasa et Lubumbashi. Boutique, HORECA et supermarchés.",
      },
      { property: "og:title", content: "AVOMIC Charcu Start RDC" },
      {
        property: "og:description",
        content: "Charcuterie fine et fromagerie artisanale made in RDC.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/images/hero-assortiment.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/images/hero-assortiment.jpg" },
    ],
  }),
  component: Index,
});

const engagements = [
  {
    icon: Flame,
    title: "Transformation locale maîtrisée",
    text: "Hachage, malaxage à froid, embossage, fumage et cuve de fromagerie de 100 litres.",
  },
  {
    icon: Snowflake,
    title: "Chaîne du froid continue",
    text: "Conservation stricte entre 0 °C et -18 °C, soutenue par une autonomie énergétique hybride.",
  },
  {
    icon: Package,
    title: "Conditionnement professionnel",
    text: "Emballage sous vide et étiquetage individuel : fraîcheur, sécurité et mise en rayon facile.",
  },
  {
    icon: Truck,
    title: "Approvisionnement flexible",
    text: "Du détail en boutique aux commandes groupées B2B, des formats pour chaque besoin.",
  },
];

const canaux = [
  {
    icon: Store,
    title: "Boutique",
    text: "Accueil des particuliers et commandes à emporter à Lubumbashi, secteur Golf / centre-ville.",
  },
  {
    icon: Hotel,
    title: "Hôtels, restaurants & traiteurs",
    text: "Livraisons hebdomadaires programmées et tarifs préférentiels sur volume.",
  },
  {
    icon: ShoppingCart,
    title: "Supermarchés & épiceries fines",
    text: "Produits préemballés sous vide avec code-barres, DLC et traçabilité par lot.",
  },
];

function Eyebrow({ children, light }: { children: string; light?: boolean }) {
  return (
    <p
      className={`text-xs font-semibold uppercase tracking-[0.35em] ${light ? "text-accent" : "text-primary"}`}
    >
      {children}
    </p>
  );
}

function Index() {
  return (
    <div id="top" className="bg-background text-foreground">
      <SiteHeader />

      {/* Ouverture plein écran */}
      <section className="relative flex min-h-[88svh] items-end overflow-hidden bg-ink text-ink-foreground md:min-h-[100svh]">
        <img
          src="/images/hero-assortiment.jpg"
          alt="Assortiment de saucisses artisanales et fromages AVOMIC"
          fetchPriority="high"
          className="hero-zoom absolute inset-0 size-full object-cover object-[center_55%] opacity-60"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,oklch(0.35_0.12_27/0.55),transparent_55%)]" />
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/30 to-ink/20" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-28 pt-36 sm:px-6 sm:pb-36 sm:pt-40">
          <p className="reveal text-[11px] font-semibold uppercase tracking-[0.3em] text-accent sm:text-xs sm:tracking-[0.4em]">
            Kinshasa · Lubumbashi · RDC
          </p>
          <h1
            className="reveal mt-6 max-w-4xl font-display text-5xl font-medium leading-[0.98] sm:text-6xl md:text-8xl lg:text-9xl"
            style={{ animationDelay: "120ms" }}
          >
            L'art de la charcuterie, <em className="text-accent">le cœur</em> du Congo.
          </h1>
          <p
            className="reveal mt-6 max-w-xl text-base leading-relaxed opacity-85 sm:mt-8 sm:text-lg"
            style={{ animationDelay: "240ms" }}
          >
            Saucisses fumées, jambon cuit et fromages affinés, nés de viandes et de lait locaux,
            sous vide et traçables.
          </p>
          <div
            className="reveal mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4"
            style={{ animationDelay: "360ms" }}
          >
            <a
              href="#gammes"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground transition hover:bg-primary/85 sm:px-8 sm:tracking-[0.25em]"
            >
              Découvrir nos gammes
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-ink-foreground/40 px-6 py-3 text-center text-xs font-semibold uppercase tracking-[0.18em] transition hover:border-accent hover:text-accent sm:px-8 sm:tracking-[0.25em]"
            >
              Passer commande
            </a>
          </div>
        </div>
        <a
          href="#infos"
          aria-label="Défiler vers le bas"
          className="absolute bottom-28 right-8 hidden animate-bounce md:block"
        >
          <ArrowDown className="size-6 text-accent" />
        </a>
      </section>

      {/* Bandeau d'infos pratiques */}
      <section
        id="infos"
        className="relative z-10 mx-auto mt-6 max-w-6xl scroll-mt-24 px-4 sm:px-6 md:-mt-20"
      >
        <div className="grid divide-y divide-border bg-card shadow-2xl md:grid-cols-3 md:divide-x md:divide-y-0">
          {[
            { icon: Clock, k: "Horaires", v: contact.hours },
            { icon: MapPin, k: "Nos sites", v: "Gombe (Kinshasa) · Golf (Lubumbashi)" },
            { icon: Truck, k: "Professionnels", v: "Livraison B2B sur réservation" },
          ].map((i) => (
            <div key={i.k} className="flex items-center gap-4 p-5 sm:p-7">
              <i.icon className="size-6 shrink-0 text-primary sm:size-7" />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                  {i.k}
                </p>
                <p className="mt-1 break-words font-display text-base sm:text-xl">{i.v}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* La maison */}
      <section id="maison" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow>La Maison</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
              Une alternative fraîche et traçable aux produits importés
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
              Fondée et dirigée par <strong className="text-foreground">Terry Sangana</strong>,
              AVOMIC Charcu Start RDC transforme les viandes locales en saucisses de plusieurs
              gammes, et le lait naturel en fromages. Nous servons les ménages urbains, les hôtels,
              les restaurants et les supermarchés avec des produits conformes aux normes d'hygiène
              et de conservation.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-3 border-t border-border pt-7 sm:mt-12 sm:gap-6 sm:pt-8">
              {[
                ["100 L", "cuve de fromagerie"],
                ["-18 °C", "chaîne du froid"],
                ["2", "villes servies"],
              ].map(([n, l]) => (
                <div key={l}>
                  <p className="font-display text-3xl text-primary sm:text-4xl md:text-5xl">{n}</p>
                  <p className="mt-1 text-[10px] uppercase leading-snug tracking-[0.1em] text-muted-foreground sm:text-xs sm:tracking-[0.15em]">
                    {l}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden shadow-2xl sm:aspect-[5/4]">
            <img
              src="/images/assortiment-maison.jpg"
              alt="Saucisses artisanales et fromages AVOMIC présentés sur une planche"
              loading="lazy"
              className="size-full object-cover"
            />
            <div className="absolute bottom-0 left-0 bg-primary px-5 py-3 text-primary-foreground sm:px-8 sm:py-6">
              <p className="font-display text-xl italic sm:text-3xl">
                « Le goût authentique du terroir »
              </p>
            </div>
          </div>
        </div>
      </section>

      <ProductRange />

      {/* Savoir-faire */}
      <section id="savoir-faire" className="scroll-mt-24 bg-ink py-20 text-ink-foreground sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <Eyebrow light>Engagements qualité & savoir-faire</Eyebrow>
          <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
            De l'atelier inox à votre table, sans rupture
          </h2>
          <div className="mt-10 grid gap-px bg-ink-foreground/10 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
            {engagements.map((e) => (
              <div key={e.title} className="bg-ink p-8 transition hover:bg-ink-foreground/5">
                <e.icon className="size-9 text-accent" />
                <h3 className="mt-6 font-display text-2xl">{e.title}</h3>
                <p className="mt-3 text-sm leading-relaxed opacity-75">{e.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-6">
            <img
              src="/images/saucisses-pesee.jpg"
              alt="Saucisses fumées AVOMIC pesées et prêtes à la vente"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <img
              src="/images/produits-emballes.jpg"
              alt="Emballages AVOMIC de saucisses fumées et de fromage"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Professionnels */}
      <section id="professionnels" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <Eyebrow>Distribution</Eyebrow>
          <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
            Particuliers comme professionnels, un circuit pour chacun
          </h2>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {canaux.map((c) => (
              <div
                key={c.title}
                className="group border-t-2 border-foreground pt-8 transition hover:border-primary"
              >
                <c.icon className="size-8 text-primary" />
                <h3 className="mt-6 font-display text-3xl">{c.title}</h3>
                <p className="mt-3 text-muted-foreground">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marché */}
      <section className="bg-secondary py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-6">
          <div>
            <Eyebrow>Étude d'opportunité 2024–2025</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
              Lubumbashi en tête de la demande
            </h2>
            <div className="mt-10 space-y-6 sm:mt-12">
              {[
                ["Lubumbashi", 53, "Marché prioritaire & ancrage Katanga"],
                ["Kinshasa", 29.7, "Capitale & grand volume de distribution"],
                ["Kasaï", 9.3, "Zone d'expansion commerciale"],
              ].map(([city, pct, note]) => (
                <div key={String(city)}>
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="font-display text-xl sm:text-2xl">
                      {city} <span className="text-sm text-muted-foreground">— {note}</span>
                    </p>
                    <p className="font-display text-3xl text-primary">
                      {String(pct).replace(".", ",")} %
                    </p>
                  </div>
                  <div className="mt-2 h-1.5 bg-border">
                    <div className="h-full bg-primary" style={{ width: `${Number(pct)}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted-foreground">Total : 92 % de la demande ciblée.</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-6">
          <Eyebrow>Contact & commandes</Eyebrow>
          <h2 className="mt-4 font-display text-4xl leading-[1.05] sm:text-5xl md:text-7xl">
            Goûtez la différence locale
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            Une commande ou un partenariat HORECA ? Terry Sangana vous répond directement.
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <a
              href={`https://wa.me/${contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-primary px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground transition hover:bg-primary/85 sm:tracking-[0.25em]"
            >
              <MessageCircle className="size-4" /> WhatsApp
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-foreground px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] transition hover:border-primary hover:text-primary sm:tracking-[0.25em]"
            >
              <Mail className="size-4" /> E-mail
            </a>
          </div>
          <div className="mt-16 grid gap-px bg-border text-left sm:grid-cols-3">
            <div className="bg-background p-6 sm:p-8">
              <Phone className="size-6 text-primary" />
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                Téléphone
              </p>
              {contact.phones.map((p) => (
                <a
                  key={p}
                  href={`tel:${p}`}
                  className="mt-1 block min-h-11 font-display text-2xl leading-11 hover:text-primary"
                >
                  {p}
                </a>
              ))}
            </div>
            <div className="bg-background p-6 sm:p-8">
              <Mail className="size-6 text-primary" />
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                E-mail
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="mt-1 block min-h-11 break-all font-display text-xl leading-11 hover:text-primary"
              >
                {contact.email}
              </a>
            </div>
            <div className="bg-background p-6 sm:p-8">
              <MapPin className="size-6 text-primary" />
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                Adresses
              </p>
              <p className="mt-1 font-display text-xl leading-snug">
                Kinshasa (Gombe)
                <br />
                Lubumbashi (Quartier Golf)
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-ink py-14 text-ink-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
          <div className="text-center md:text-left">
            <p className="font-display text-3xl">AVOMIC</p>
            <p className="text-[10px] uppercase tracking-[0.35em] text-accent">Charcu Start RDC</p>
          </div>
          <p className="text-sm opacity-60">
            © {2026} AVOMIC Charcu Start RDC · Charcuterie fine & fromagerie artisanale · RDC
          </p>
        </div>
      </footer>
      <a
        href={`https://wa.me/${contact.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter AVOMIC sur WhatsApp"
        className="fixed bottom-4 right-4 z-40 inline-flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl transition hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:hidden"
      >
        <MessageCircle aria-hidden="true" className="size-6" />
        <span className="sr-only">WhatsApp</span>
      </a>
    </div>
  );
}
