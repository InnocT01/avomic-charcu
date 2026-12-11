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
      { title: "AVOMIC Charcu Start RDC — Transformation agroalimentaire" },
      {
        name: "description",
        content:
          "AVOMIC évolue dans la transformation et la commercialisation de produits charcutiers et fromagers, avec une ambition de développer une offre locale compétitive en RDC.",
      },
      { property: "og:title", content: "AVOMIC Charcu Start RDC — Transformation agroalimentaire" },
      {
        property: "og:description",
        content:
          "AVOMIC évolue dans la transformation et la commercialisation de produits charcutiers et fromagers en République démocratique du Congo.",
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
    title: "Valorisation locale",
    text: "Encourager la transformation des ressources disponibles localement et renforcer la création de valeur au sein de l'économie nationale.",
  },
  {
    title: "Développement des produits",
    text: "Construire une offre charcutière et fromagère adaptée aux habitudes de consommation et aux exigences du marché.",
  },
  {
    title: "Expansion commerciale",
    text: "Développer progressivement les circuits de distribution et les partenariats avec les acteurs du commerce alimentaire.",
  },
];

const transformationSteps = [
  {
    title: "Sélection des matières premières",
    text: "La qualité commence par le choix des matières premières. Leur sélection constitue une étape déterminante dans l'obtention de produits adaptés aux exigences de transformation.",
  },
  {
    title: "Maîtrise des procédés",
    text: "Les différentes opérations de préparation, de transformation et d'élaboration sont adaptées aux caractéristiques des produits et aux objectifs de fabrication.",
  },
  {
    title: "Conservation et conditionnement",
    text: "La conservation et le conditionnement occupent une place essentielle dans la préservation des caractéristiques des produits et leur mise à disposition sur le marché.",
  },
  {
    title: "Orientation marché",
    text: "Notre démarche intègre les attentes des consommateurs et les besoins des circuits de distribution afin de développer une offre commerciale pertinente.",
  },
];

const distributionSegments = [
  {
    title: "Distribution alimentaire",
    text: "Nous souhaitons collaborer avec les commerces de détail, épiceries, supermarchés et points de vente spécialisés désireux de diversifier leur assortiment avec des produits issus de la transformation locale.",
  },
  {
    title: "Hôtellerie et restauration",
    text: "Nous entendons développer des relations avec les hôtels, restaurants, traiteurs et établissements de restauration ayant des besoins réguliers en produits charcutiers et fromagers.",
  },
  {
    title: "Grossistes et distributeurs",
    text: "AVOMIC entend également explorer des partenariats avec les opérateurs commerciaux intéressés par le développement et la distribution de produits alimentaires transformés localement.",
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
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-24 pt-32 sm:px-6 sm:pb-28 sm:pt-36 lg:pb-36 lg:pt-40">
          <p className="reveal text-[11px] font-semibold uppercase tracking-[0.3em] text-accent sm:text-xs sm:tracking-[0.4em]">
            AVOMIC CHARCU START RDC | TRANSFORMATION AGROALIMENTAIRE
          </p>
          <h1
            className="reveal mt-6 max-w-5xl font-display text-4xl font-medium leading-[0.98] sm:text-5xl md:text-4xl lg:text-7xl xl:text-8xl"
            style={{ animationDelay: "120ms" }}
          >
            L'excellence charcutière. Le savoir-faire fromager. Une signature congolaise.
          </h1>
          <p
            className="reveal mt-4 max-w-3xl text-base leading-relaxed opacity-85 sm:mt-6 lg:text-lg"
            style={{ animationDelay: "240ms" }}
          >
            AVOMIC évolue dans la transformation et la commercialisation de produits charcutiers et
            fromagers, avec une ambition claire : développer une offre locale compétitive, répondre
            aux nouvelles exigences du marché alimentaire et valoriser le potentiel de transformation
            agroalimentaire en République démocratique du Congo.
          </p>
          <div
            className="reveal mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4"
            style={{ animationDelay: "360ms" }}
          >
            <a
              href="#gammes"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground transition hover:bg-primary/85 sm:px-8 sm:tracking-[0.25em]"
            >
              Explorer nos produits
            </a>
            <a
              href="#partenariats"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-ink-foreground/40 px-6 py-3 text-center text-xs font-semibold uppercase tracking-[0.18em] transition hover:border-accent hover:text-accent sm:px-8 sm:tracking-[0.25em]"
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
        className="relative z-10 mx-auto mt-6 max-w-6xl scroll-mt-24 px-4 sm:px-6 md:-mt-20"
      >
        <div className="grid divide-y divide-border bg-card shadow-xl md:grid-cols-3 md:divide-x md:divide-y-0">
          {[
            {
              icon: Package,
              k: "Activité",
              v: "Transformation agroalimentaire",
              href: "#maison",
            },
            {
              icon: Package,
              k: "Nos gammes",
              v: "Charcuterie & fromagerie",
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
            <Eyebrow>Présentation de l'entreprise</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
              Créer de la valeur locale à travers la transformation agroalimentaire.
            </h2>
            <p className="mt-6 font-display text-xl leading-relaxed text-foreground sm:text-2xl">
              Une vision entrepreneuriale tournée vers la qualité, la transformation et le
              développement du marché congolais.
            </p>
            <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
              <p>
                AVOMIC Charcu Start RDC est une entreprise agroalimentaire spécialisée dans la
                transformation et la commercialisation de produits charcutiers et fromagers.
              </p>
              <p>
                Notre démarche repose sur une conviction : le développement du secteur alimentaire
                congolais passe aussi par la capacité à transformer localement les matières
                premières, à développer des produits à valeur ajoutée et à construire des
                entreprises capables de répondre durablement aux attentes du marché.
              </p>
              <p>
                À travers ses activités, AVOMIC entend contribuer à l'évolution de l'offre
                alimentaire locale, au développement des compétences de transformation et à
                l'émergence de nouvelles opportunités commerciales dans la filière agroalimentaire.
              </p>
            </div>
            <p className="mt-6 border-l-2 border-primary pl-4 font-display text-xl italic text-foreground">
              Notre ambition est de faire de la transformation locale un véritable levier de
              développement économique et commercial.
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

      <section id="vision" className="scroll-mt-24 bg-secondary py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <Eyebrow>Notre vision</Eyebrow>
          <h2 className="mt-4 max-w-4xl font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
            Participer à la construction d'une industrie alimentaire locale plus compétitive.
          </h2>
          <div className="mt-8 max-w-4xl space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              Nous envisageons un marché agroalimentaire congolais dans lequel les entreprises
              locales occupent une place croissante dans la production, la transformation et la
              distribution des produits alimentaires.
            </p>
            <p>
              AVOMIC inscrit son développement dans cette dynamique, avec la volonté de consolider
              son savoir-faire, d'élargir ses gammes et de développer des relations commerciales
              durables avec les consommateurs et les professionnels.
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

      <section id="savoir-faire" className="scroll-mt-24 bg-ink py-20 text-ink-foreground sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="max-w-3xl">
            <Eyebrow light>Savoir-faire et processus de transformation</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
              La qualité se construit à chaque étape de transformation.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed opacity-75 sm:text-lg">
              Dans l'industrie agroalimentaire, la qualité du produit fini dépend de la maîtrise de
              l'ensemble de la chaîne de transformation. De la sélection des matières premières au
              conditionnement, chaque opération contribue aux caractéristiques du produit et à sa
              conformité aux exigences de conservation et de commercialisation.
            </p>
          </div>
          <div className="mt-10 grid gap-px bg-ink-foreground/10 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
            {transformationSteps.map((step, index) => (
              <article key={step.title} className="bg-ink p-6 sm:p-8">
                <p className="font-display text-3xl text-accent">0{index + 1}</p>
                <h3 className="mt-5 font-display text-2xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed opacity-75">{step.text}</p>
              </article>
            ))}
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

      <section id="partenariats" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <Eyebrow>Distribution et partenariats</Eyebrow>
          <h2 className="mt-4 max-w-4xl font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
            Des produits locaux. De nouvelles opportunités commerciales.
          </h2>
          <p className="mt-6 max-w-4xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            AVOMIC souhaite développer des relations commerciales avec les différents acteurs de la
            chaîne alimentaire. Notre approche s'adresse aussi bien aux consommateurs qu'aux
            professionnels à la recherche de solutions d'approvisionnement en produits charcutiers
            et fromagers.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {distributionSegments.map((segment) => (
              <article key={segment.title} className="border-t border-border pt-6 sm:pt-8">
                <h3 className="font-display text-2xl sm:text-3xl">{segment.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{segment.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-10 flex flex-col items-start gap-5 border-t border-border pt-7 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl font-display text-xl sm:text-2xl">
              Vous êtes distributeur, restaurateur ou acheteur professionnel ? Échangeons sur vos
              besoins et les possibilités de collaboration.
            </p>
            <a
              href="#contact"
              className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-primary px-6 py-3 text-center text-xs font-semibold uppercase tracking-[0.12em] text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-8"
            >
              Discuter d'un partenariat commercial
            </a>
          </div>
        </div>
      </section>

      <section id="marche" className="scroll-mt-24 bg-secondary py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-5 sm:px-6">
          <Eyebrow>Marché et opportunités</Eyebrow>
          <h2 className="mt-4 max-w-4xl font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
            Le potentiel de la transformation alimentaire en République démocratique du Congo.
          </h2>
          <div className="mt-8 max-w-4xl space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              La croissance des besoins alimentaires, la diversification des habitudes de
              consommation et les opportunités de développement des chaînes de valeur locales
              ouvrent de nouvelles perspectives pour les entreprises de transformation
              agroalimentaire en RDC.
            </p>
            <p>
              Dans ce contexte, le développement d'une offre locale structurée constitue un enjeu
              économique et commercial important.
            </p>
            <p>
              AVOMIC ambitionne de prendre part à cette évolution en développant ses activités dans
              la transformation charcutière et fromagère, en consolidant ses capacités opérationnelles
              et en élargissant progressivement ses débouchés commerciaux.
            </p>
          </div>
          <p className="mt-8 border-l-2 border-primary pl-5 font-display text-2xl text-foreground sm:text-3xl">
            Transformer localement, développer des marchés et contribuer à une économie alimentaire
            plus productive.
          </p>
        </div>
      </section>

      <section id="engagement" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <div>
            <Eyebrow>Engagement et ancrage local</Eyebrow>
            <h2 className="mt-4 font-display text-4xl leading-[1.05] sm:text-5xl">
              Une ambition entrepreneuriale ancrée dans le développement local.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              Au-delà de la commercialisation de produits alimentaires, AVOMIC porte une ambition
              de création de valeur au sein de l'économie congolaise.
            </p>
            <p>
              La transformation locale représente une opportunité de renforcer les activités
              économiques, de développer les compétences techniques et de créer des passerelles
              entre les producteurs de matières premières, les transformateurs et les circuits de
              distribution.
            </p>
            <p>
              Nous souhaitons inscrire notre développement dans une logique de collaboration, de
              valorisation des ressources disponibles et de progression durable de notre activité.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 text-center sm:px-6">
          <Eyebrow>Contact et conversion commerciale</Eyebrow>
          <h2 className="mx-auto mt-4 max-w-5xl font-display text-4xl leading-[1.05] sm:text-5xl md:text-7xl">
            Donnons une nouvelle dimension à vos approvisionnements alimentaires.
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Vous souhaitez découvrir nos produits, passer une commande ou explorer une opportunité
            de collaboration commerciale ?
          </p>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Notre équipe est disponible pour échanger avec les particuliers, les acheteurs
            professionnels, les distributeurs et les partenaires intéressés par les activités
            d'AVOMIC Charcu Start RDC.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Bonjour, je souhaite passer une commande.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-primary px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:tracking-[0.25em]"
            >
              <MessageCircle className="size-4" /> Passer une commande
            </a>
            <a
              href={`mailto:${contact.email}?subject=${encodeURIComponent("Demande d'offre commerciale")}`}
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-foreground px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:tracking-[0.25em]"
            >
              <Mail className="size-4" /> Demander une offre commerciale
            </a>
            <a
              href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Bonjour, je souhaite devenir partenaire d'AVOMIC Charcu Start RDC.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-foreground px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:tracking-[0.25em]"
            >
              <MessageCircle className="size-4" /> Devenir partenaire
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
        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-[minmax(0,1fr)_minmax(18rem,0.8fr)] md:items-end">
          <div>
            <p className="font-display text-3xl">AVOMIC</p>
            <p className="text-[10px] uppercase tracking-[0.35em] text-accent">Charcu Start RDC</p>
            <p className="mt-5 max-w-3xl text-sm leading-relaxed opacity-75">
              AVOMIC Charcu Start RDC évolue dans la transformation et la commercialisation de
              produits charcutiers et fromagers, avec une ambition : contribuer au développement
              d'une offre agroalimentaire locale compétitive en République démocratique du Congo.
            </p>
          </div>
          <div className="md:text-right">
            <p className="font-display text-lg text-accent">
              AVOMIC — La transformation locale au service de l'excellence alimentaire.
            </p>
            <p className="mt-3 text-xs opacity-60">© {2026} AVOMIC Charcu Start RDC</p>
          </div>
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
