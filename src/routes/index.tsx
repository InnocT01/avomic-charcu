import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  Phone,
  Mail,
  MessageCircle,
  Package,
} from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { ProductRange } from "@/components/site/ProductRange";
import { Sausage360Section } from "@/components/site/Sausage360Section";
import { ShopSection } from "@/components/site/ShopSection";
import { ActivitiesSection } from "@/components/site/ActivitiesSection";
import { FacebookCta } from "@/components/site/FacebookCta";
import { CartDrawer } from "@/components/site/CartDrawer";
import { contact } from "@/lib/catalogue";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AVOMIC Charcu Start RDC — Charcuterie et fromagerie" },
      {
        name: "description",
        content:
          "Découvrez les produits charcutiers et fromagers transformés localement par AVOMIC Charcu Start RDC. Contactez-nous pour vos commandes et approvisionnements.",
      },
      { property: "og:title", content: "AVOMIC Charcu Start RDC — Charcuterie et fromagerie" },
      {
        property: "og:description",
        content:
          "Deux gammes de produits transformés localement : charcuterie et fromagerie. Contactez AVOMIC pour vos commandes et approvisionnements.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/images/hero-assortiment.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/images/hero-assortiment.jpg" },
    ],
  }),
  component: Index,
});

const strategicAxes = [
  {
    title: "Transformation locale",
    text: "Des produits charcutiers et fromagers transformés localement par AVOMIC.",
  },
  {
    title: "Deux gammes complémentaires",
    text: "Charcuterie et fromagerie réunies dans une même offre pour vos repas et approvisionnements.",
  },
  {
    title: "Commandes et partenariats",
    text: "Un contact direct pour les particuliers, commerces, restaurants et distributeurs.",
  },
];

const transformationSteps = [
  {
    title: "Choix des matières premières",
    text: "Des matières premières choisies en fonction de chaque préparation.",
  },
  {
    title: "Préparation et transformation",
    text: "Des étapes adaptées aux produits charcutiers et fromagers.",
  },
  {
    title: "Conservation et conditionnement",
    text: "Des étapes essentielles avant la mise à disposition des produits.",
  },
  {
    title: "Besoins des clients",
    text: "Une offre destinée aux particuliers et aux professionnels de l'alimentaire.",
  },
];

const distributionSegments = [
  {
    title: "Distribution alimentaire",
    text: "Commerces, épiceries, supermarchés et points de vente peuvent nous contacter pour référencer nos produits.",
  },
  {
    title: "Hôtellerie et restauration",
    text: "Hôtels, restaurants et traiteurs peuvent échanger avec AVOMIC sur leurs besoins en charcuterie et fromages.",
  },
  {
    title: "Grossistes et distributeurs",
    text: "Grossistes et distributeurs : discutons des possibilités de commercialiser les produits AVOMIC.",
  },
];

function Eyebrow({ children, light }: { children: string; light?: boolean }) {
  return (
    <p
      className={`text-[10px] font-semibold uppercase tracking-[0.16em] sm:text-xs sm:tracking-[0.35em] ${light ? "text-accent" : "text-primary"}`}
    >
      {children}
    </p>
  );
}

function Index() {
  const [showMobileOrder, setShowMobileOrder] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    const contactActions = document.getElementById("contact-actions");
    if (!hero || !contactActions) return;

    let heroVisible = true;
    let contactActionsVisible = false;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === hero) heroVisible = entry.isIntersecting;
          if (entry.target === contactActions) contactActionsVisible = entry.isIntersecting;
        }
        setShowMobileOrder(!heroVisible && !contactActionsVisible);
      },
      { threshold: 0.1 },
    );

    observer.observe(hero);
    observer.observe(contactActions);
    return () => observer.disconnect();
  }, []);

  return (
    <div id="top" className="bg-background text-foreground">
      <SiteHeader />

      {/* Ouverture plein écran */}
      <section
        id="hero"
        className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink text-ink-foreground"
      >
        <img
          src="/images/hero-assortiment.jpg"
          alt="Assortiment de saucisses artisanales et fromages AVOMIC"
          fetchPriority="high"
          className="hero-zoom absolute inset-0 size-full object-cover object-[center_55%] opacity-60"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,oklch(0.35_0.12_27/0.55),transparent_55%)]" />
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/30 to-ink/20" />
        <div className="relative mx-auto w-full max-w-7xl px-4 pb-24 pt-28 sm:px-6 sm:pb-28 sm:pt-36 lg:pb-36 lg:pt-40">
          <h1
            className="reveal mt-0 max-w-5xl font-display text-balance text-4xl font-medium leading-[0.98] sm:text-5xl lg:text-7xl xl:text-8xl"
            style={{ animationDelay: "120ms" }}
          >
            Produits charcutiers et fromagers transformés localement.
          </h1>
          <p
            className="reveal mt-4 max-w-3xl text-base leading-relaxed opacity-85 sm:mt-6 lg:text-lg"
            style={{ animationDelay: "240ms" }}
          >
            Saucisses, merguez, jambons et fromages : AVOMIC réunit deux gammes de produits
            transformés localement. Particuliers et professionnels peuvent nous contacter directement
            pour connaître les références disponibles et passer commande.
          </p>
          <div
            className="reveal mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4"
            style={{ animationDelay: "360ms" }}
          >
            <a
              href="#gammes"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.12em] text-primary-foreground transition hover:bg-primary/85 sm:w-auto sm:px-8 sm:tracking-[0.25em]"
            >
              Explorer nos produits
            </a>
            <a
              href="#partenariats"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-ink-foreground/40 px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.12em] transition hover:border-accent hover:text-accent sm:w-auto sm:px-8 sm:tracking-[0.25em]"
            >
              Développer un partenariat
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
        className="relative z-10 mx-auto mt-4 max-w-6xl scroll-mt-20 px-4 sm:mt-6 sm:scroll-mt-24 sm:px-6 md:-mt-20"
      >
        <div className="grid divide-y divide-border bg-card shadow-xl md:grid-cols-3 md:divide-x md:divide-y-0">
          {[
            {
              icon: Package,
              k: "Spécialité",
              v: "Charcuterie & fromagerie",
              href: "#maison",
            },
            {
              icon: Package,
              k: "Nos clients",
              v: "Particuliers & professionnels",
              href: "#gammes",
            },
            {
              icon: Phone,
              k: "Contact",
              v: contact.phones[1],
              href: `tel:${contact.phones[1]}`,
            },
          ].map((i) => (
            <a
              key={i.k}
              href={i.href}
              className="flex min-h-20 items-center gap-4 p-4 transition-colors hover:bg-secondary sm:p-7"
            >
              <i.icon className="size-6 shrink-0 text-primary sm:size-7" />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                  {i.k}
                </p>
                <p className="mt-1 break-words font-display text-base sm:text-xl">{i.v}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <Sausage360Section />

      {/* La maison */}
      <section id="maison" className="scroll-mt-20 py-14 sm:scroll-mt-24 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:gap-12 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow>Présentation de l'entreprise</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
              Une offre locale de charcuterie et de fromages.
            </h2>
            <p className="mt-6 font-display text-xl leading-relaxed text-foreground sm:text-2xl">
              Deux gammes complémentaires, pour les particuliers comme pour les professionnels.
            </p>
            <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                AVOMIC Charcu Start RDC transforme et commercialise des produits charcutiers et
                fromagers. Notre offre comprend notamment des saucisses, des merguez, des jambons et
                des fromages.
              </p>
              <p>
                Nous proposons ces produits aux ménages et aux professionnels qui recherchent une
                offre locale pour leurs repas ou leurs approvisionnements.
              </p>
            </div>
            <p className="mt-6 border-l-2 border-primary pl-4 font-display text-xl italic text-foreground">
              Une offre locale, deux gammes et un contact direct pour vos commandes.
            </p>
          </div>
          <div className="photo-depth relative aspect-[4/3] overflow-hidden shadow-xl sm:aspect-[5/4]">
            <img
              src="/images/assortiment-maison.jpg"
              alt="Saucisses et fromages AVOMIC présentés sur une planche"
              loading="lazy"
              className="size-full object-cover"
            />
            <div className="absolute bottom-0 left-0 bg-primary px-5 py-3 text-primary-foreground sm:px-8 sm:py-6">
              <p className="font-display text-xl sm:text-3xl">Saucisses & fromages AVOMIC</p>
            </div>
          </div>
        </div>
      </section>

      <section id="vision" className="scroll-mt-20 bg-secondary py-14 sm:scroll-mt-24 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Eyebrow>Notre vision</Eyebrow>
          <h2 className="mt-4 max-w-4xl font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
            Développer une offre locale qui répond aux besoins des clients.
          </h2>
          <div className="mt-8 max-w-4xl space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              AVOMIC transforme et commercialise des produits charcutiers et fromagers pour les
              particuliers et les professionnels.
            </p>
            <p>
              Nous voulons mieux faire connaître nos gammes, répondre aux demandes et développer
              des relations commerciales avec les acteurs de l'alimentaire.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {strategicAxes.map((axis, index) => (
              <article key={axis.title} className="border-t border-border pt-6 sm:pt-8">
                <p className="font-display text-3xl text-primary">0{index + 1}</p>
                <h3 className="mt-4 font-display text-2xl sm:text-3xl">{axis.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{axis.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ProductRange />

      <ShopSection />

      <section
        id="savoir-faire"
        className="scroll-mt-20 bg-ink py-14 text-ink-foreground sm:scroll-mt-24 sm:py-20 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <Eyebrow light>Savoir-faire et processus de transformation</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
              Des étapes adaptées à chaque produit.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed opacity-75 sm:text-lg">
              De la sélection des matières premières au conditionnement, AVOMIC adapte les étapes de
              transformation aux produits charcutiers et fromagers et à leur commercialisation.
            </p>
          </div>
          <div className="mt-8 grid gap-px bg-ink-foreground/10 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
            {transformationSteps.map((step, index) => (
              <article key={step.title} className="bg-ink p-6 sm:p-8">
                <p className="font-display text-3xl text-accent">0{index + 1}</p>
                <h3 className="mt-5 font-display text-2xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed opacity-75">{step.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 grid gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5">
            <figure className="photo-depth relative aspect-[4/3] overflow-hidden">
              <img
                src="/images/saucisses-pesee.jpg"
                alt="Saucisses AVOMIC présentées sur une balance"
                loading="lazy"
                className="size-full object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/90 to-transparent px-6 pb-5 pt-14 font-display text-2xl sm:text-3xl">
                Saucisses
              </figcaption>
            </figure>
            <figure className="photo-depth relative aspect-[4/3] overflow-hidden">
              <img
                src="/images/produits-emballes.jpg"
                alt="Produits AVOMIC emballés"
                loading="lazy"
                className="size-full object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/90 to-transparent px-6 pb-5 pt-14 font-display text-2xl sm:text-3xl">
                Produits emballés
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="partenariats" className="scroll-mt-20 py-14 sm:scroll-mt-24 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Eyebrow>Distribution et partenariats</Eyebrow>
          <h2 className="mt-4 max-w-4xl font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
            Une offre pour les particuliers et les professionnels.
          </h2>
          <p className="mt-6 max-w-4xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Vous recherchez des produits charcutiers et fromagers pour votre commerce, restaurant ou
            point de vente ? Contactez AVOMIC pour connaître les références disponibles et discuter
            de vos besoins.
          </p>
          <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {distributionSegments.map((segment) => (
              <article key={segment.title} className="border-t border-border pt-6 sm:pt-8">
                <h3 className="font-display text-2xl sm:text-3xl">{segment.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{segment.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-col items-stretch gap-4 border-t border-border pt-6 sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:pt-7">
            <p className="max-w-2xl font-display text-xl sm:text-2xl">
              Distributeur, restaurateur ou acheteur professionnel ? Parlons de vos besoins et de
              nos produits.
            </p>
            <a
              href="#contact"
              className="inline-flex min-h-12 w-full shrink-0 items-center justify-center rounded-full bg-primary px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.12em] text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto sm:px-8"
            >
              Discuter d'un partenariat commercial
            </a>
          </div>
        </div>
      </section>

      <section id="marche" className="scroll-mt-20 bg-secondary py-14 sm:scroll-mt-24 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <Eyebrow>Marché et opportunités</Eyebrow>
          <h2 className="mt-4 max-w-4xl font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
            Une offre locale de charcuterie et de fromages pour le marché congolais.
          </h2>
          <div className="mt-8 max-w-4xl space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              Les ménages et les professionnels ont besoin de choix pour leurs repas et leurs
              approvisionnements. AVOMIC propose des produits charcutiers et fromagers transformés
              localement.
            </p>
            <p>
              Nos deux gammes réunissent des références destinées à différents usages. Contactez-nous
              pour connaître les produits disponibles et discuter de vos besoins.
            </p>
          </div>
          <p className="mt-8 border-l-2 border-primary pl-5 font-display text-2xl text-foreground sm:text-3xl">
            Deux gammes locales, un contact direct pour vos commandes et approvisionnements.
          </p>
        </div>
      </section>

      <section id="engagement" className="scroll-mt-20 py-14 sm:scroll-mt-24 sm:py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:gap-10 sm:px-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <Eyebrow>Engagement et ancrage local</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] sm:text-5xl">
              Faire grandir l'offre AVOMIC par la transformation locale.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              AVOMIC transforme et commercialise des produits charcutiers et fromagers en RDC.
            </p>
            <p>
              En développant nos gammes et nos relations avec les commerces, restaurants et
              distributeurs, nous voulons mieux répondre aux besoins d'approvisionnement de nos
              clients.
            </p>
          </div>
        </div>
      </section>

      <ActivitiesSection />
      <FacebookCta />

      <section id="video" className="scroll-mt-20 bg-secondary py-14 sm:scroll-mt-24 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Eyebrow>AVOMIC en vidéo</Eyebrow>
          <h2 className="mt-4 max-w-4xl font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
            Découvrez AVOMIC en images.
          </h2>
          <div className="mt-8 aspect-video overflow-hidden rounded-sm bg-ink shadow-xl sm:mt-10">
            <iframe
              className="size-full border-0"
              src="https://www.youtube-nocookie.com/embed/yOCGngf5BUw"
              title="Vidéo AVOMIC CHARCU STARTRDC"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 py-14 sm:scroll-mt-24 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <Eyebrow>Contact et conversion commerciale</Eyebrow>
          <h2 className="mx-auto mt-4 max-w-5xl font-display text-4xl leading-[1.05] sm:text-5xl md:text-7xl">
            Besoin de charcuterie ou de fromages pour vos repas ou votre activité ?
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Découvrez nos gammes, passez commande ou échangez avec AVOMIC sur vos besoins
            d'approvisionnement.
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Particuliers, commerces, restaurants et distributeurs : contactez-nous pour connaître
            les références disponibles et demander une offre commerciale.
          </p>
          <div
            id="contact-actions"
            className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4"
          >
            <a
              href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Bonjour, je souhaite passer une commande.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-primary px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto sm:px-8 sm:text-xs sm:tracking-[0.25em]"
            >
              <MessageCircle className="size-4" /> Passer une commande
            </a>
            <a
              href={`mailto:${contact.email}?subject=${encodeURIComponent("Demande d'offre commerciale")}`}
              className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full border border-foreground px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto sm:px-8 sm:text-xs sm:tracking-[0.25em]"
            >
              <Mail className="size-4" /> Demander une offre commerciale
            </a>
            <a
              href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Bonjour, je souhaite devenir partenaire d'AVOMIC Charcu Start RDC.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full border border-foreground px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto sm:px-8 sm:text-xs sm:tracking-[0.25em]"
            >
              <MessageCircle className="size-4" /> Devenir partenaire
            </a>
          </div>
          <div className="mt-10 grid gap-px bg-border text-left sm:mt-16 md:grid-cols-2 xl:grid-cols-3">
            <div className="bg-background p-6 sm:p-8">
              <Phone className="size-6 text-primary" />
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                Téléphone
              </p>
              {contact.phones.map((p) => (
                <a
                  key={p}
                  href={`tel:${p}`}
                  className="mt-1 block min-h-11 font-display text-2xl leading-11 transition-colors hover:text-primary"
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
                className="mt-1 block min-h-11 break-all font-display text-xl leading-11 transition-colors hover:text-primary"
              >
                {contact.email}
              </a>
            </div>
            <div className="bg-background p-6 sm:p-8">
              <MessageCircle className="size-6 text-primary" />
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                WhatsApp
              </p>
              <a
                href={`https://wa.me/${contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block min-h-11 font-display text-2xl leading-11 transition-colors hover:text-primary"
              >
                {contact.phones[1]}
              </a>
            </div>
          </div>
        </div>
      </section>

      <CartDrawer />
      <footer className="bg-ink py-10 text-ink-foreground sm:py-14">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:gap-8 sm:px-6 md:grid-cols-[minmax(0,1fr)_minmax(18rem,0.8fr)] md:items-end">
          <div>
            <p className="font-display text-3xl">AVOMIC</p>
            <p className="text-[10px] uppercase tracking-[0.35em] text-accent">Charcu Start RDC</p>
            <p className="mt-5 max-w-3xl text-sm leading-relaxed opacity-75">
              AVOMIC Charcu Start RDC transforme et commercialise des produits charcutiers et
              fromagers pour les particuliers et les professionnels en RDC.
            </p>
          </div>
          <div className="md:text-right">
            <p className="font-display text-lg text-accent">
              AVOMIC — Charcuterie et fromagerie transformées localement.
            </p>
            <p className="mt-3 text-xs opacity-60">© {2026} AVOMIC Charcu Start RDC</p>
          </div>
        </div>
      </footer>
      {showMobileOrder && (
        <a
          href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Bonjour, je souhaite passer une commande.")}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Passer une commande via WhatsApp"
          className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-[calc(1rem+env(safe-area-inset-right))] z-40 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-xs font-semibold text-primary-foreground shadow-xl transition-colors hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden"
        >
          <MessageCircle aria-hidden="true" className="size-4 shrink-0" />
          <span>Commander</span>
        </a>
      )}
    </div>
  );
}
