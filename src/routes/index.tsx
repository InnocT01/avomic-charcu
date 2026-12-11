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
import { contact } from "@/lib/catalogue";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AVOMIC Charcu Start RDC — Saucisses & fromages" },
      {
        name: "description",
        content:
          "Découvrez les saucisses et les fromages proposés par AVOMIC Charcu Start RDC. Contactez-nous pour les disponibilités.",
      },
      { property: "og:title", content: "AVOMIC Charcu Start RDC — Saucisses & fromages" },
      {
        property: "og:description",
        content: "Découvrez les saucisses et les fromages proposés par AVOMIC Charcu Start RDC.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/images/hero-assortiment.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/images/hero-assortiment.jpg" },
    ],
  }),
  component: Index,
});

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
            AVOMIC CHARCU START RDC
          </p>
          <h1
            className="reveal mt-6 max-w-4xl font-display text-5xl font-medium leading-[0.98] sm:text-6xl md:text-8xl lg:text-9xl"
            style={{ animationDelay: "120ms" }}
          >
            Saucisses & fromages, <em className="text-accent">à découvrir.</em>
          </h1>
          <p
            className="reveal mt-6 max-w-xl text-base leading-relaxed opacity-85 sm:mt-8 sm:text-lg"
            style={{ animationDelay: "240ms" }}
          >
            Découvrez les produits proposés par AVOMIC. Contactez-nous pour connaître les références
            et formats disponibles.
          </p>
          <div
            className="reveal mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4"
            style={{ animationDelay: "360ms" }}
          >
            <a
              href="#gammes"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground transition hover:bg-primary/85 sm:px-8 sm:tracking-[0.25em]"
            >
              Découvrir les produits
            </a>
            <a
              href={`https://wa.me/${contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-ink-foreground/40 px-6 py-3 text-center text-xs font-semibold uppercase tracking-[0.18em] transition hover:border-accent hover:text-accent sm:px-8 sm:tracking-[0.25em]"
            >
              Écrire sur WhatsApp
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
        <div className="grid divide-y divide-border bg-card shadow-xl md:grid-cols-3 md:divide-x md:divide-y-0">
          {[
            { icon: Package, k: "Produits", v: "Saucisses & fromages", href: "#gammes" },
            {
              icon: MessageCircle,
              k: "Disponibilités",
              v: "À confirmer auprès d'AVOMIC",
              href: `https://wa.me/${contact.whatsapp}`,
            },
            {
              icon: Phone,
              k: "Contact direct",
              v: contact.phones[1],
              href: `tel:${contact.phones[1]}`,
            },
          ].map((i) => (
            <a
              key={i.k}
              href={i.href}
              className="flex items-center gap-4 p-5 transition-colors hover:bg-secondary sm:p-7"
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

      {/* La maison */}
      <section id="maison" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow>La Maison</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
              Une maison de charcuterie et de fromagerie
            </h2>
            <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
              AVOMIC Charcu Start RDC présente ses gammes de charcuterie et de fromagerie. Cette
              page met en avant des saucisses et des fromages. Pour connaître les références et
              formats disponibles, contactez directement AVOMIC.
            </p>
            <div className="mt-10 flex flex-wrap gap-3 border-t border-border pt-7 sm:mt-12 sm:pt-8">
              {["Saucisses", "Fromages", "Formats à confirmer"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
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

      <ProductRange />

      <section id="photos" className="scroll-mt-24 bg-ink py-20 text-ink-foreground sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="max-w-3xl">
            <Eyebrow light>En images</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
              Les produits AVOMIC
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed opacity-75 sm:text-lg">
              Retrouvez quelques images des saucisses et des fromages. Contactez-nous pour confirmer
              les produits et formats disponibles.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2">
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

      <section id="commande" className="scroll-mt-24 bg-secondary py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <Eyebrow>Commande</Eyebrow>
          <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
            Besoin d'une information ?
          </h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-3 sm:gap-6">
            {[
              ["01", "Choisissez", "Parcourez les photos et les gammes présentées."],
              ["02", "Contactez AVOMIC", "Indiquez le produit qui vous intéresse."],
              ["03", "Confirmez", "Demandez les disponibilités et les formats."],
            ].map(([number, title, text]) => (
              <div key={number} className="border-t border-border pt-5 sm:pt-7">
                <p className="font-display text-3xl text-primary">{number}</p>
                <h3 className="mt-3 font-display text-2xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
          <a
            href={`https://wa.me/${contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-primary px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <MessageCircle aria-hidden="true" className="size-4" />
            Contacter AVOMIC
          </a>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-6">
          <Eyebrow>Contact & commandes</Eyebrow>
          <h2 className="mt-4 font-display text-4xl leading-[1.05] sm:text-5xl md:text-7xl">
            Parlons de votre demande
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            Pour connaître les produits disponibles ou poser une question, contactez AVOMIC.
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <a
              href={`https://wa.me/${contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-primary px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:tracking-[0.25em]"
            >
              <MessageCircle className="size-4" /> WhatsApp
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-foreground px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:tracking-[0.25em]"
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

      <footer className="bg-ink py-14 text-ink-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
          <div className="text-center md:text-left">
            <p className="font-display text-3xl">AVOMIC</p>
            <p className="text-[10px] uppercase tracking-[0.35em] text-accent">Charcu Start RDC</p>
          </div>
          <p className="text-sm opacity-60">
            © {2026} AVOMIC Charcu Start RDC · Charcuterie & fromagerie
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
