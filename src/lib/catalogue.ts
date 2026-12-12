export type Product = { name: string };

export const charcuterie: Product[] = [
  { name: "Saucisses fumées artisanales" },
  { name: "Merguez & saucisses fraîches" },
  { name: "Jambon cuit artisanal" },
  { name: "Viandes assaisonnées & spécialités" },
];

export const fromagerie: Product[] = [
  { name: "Fromages" },
];

export type ProductCategory = "charcuterie" | "fromagerie";

export type ShopProduct = {
  id: string;
  name: string;
  label: string;
  price: number;
  category: ProductCategory;
  image: string;
};

export const shopProducts: ShopProduct[] = [
  {
    id: "saucisse-400g",
    name: "Saucisses — paquet de 400 g",
    label: "Paquet de saucisses — 400 g",
    price: 5,
    category: "charcuterie",
    image: "/images/saucisses-sous-vide.jpg",
  },
  {
    id: "saucisse-1kg",
    name: "Saucisse — 1 kg",
    label: "Saucisse — 1 kg",
    price: 12,
    category: "charcuterie",
    image: "/images/saucisses-sous-vide.jpg",
  },
  {
    id: "fromage-250g",
    name: "Fromage — paquet de 250 g",
    label: "Paquet de fromage — 250 g",
    price: 5,
    category: "fromagerie",
    image: "/images/meules-fromage.jpg",
  },
  {
    id: "fromage-boule",
    name: "Boule de fromage",
    label: "Boule de fromage",
    price: 15,
    category: "fromagerie",
    image: "/images/meules-fromage.jpg",
  },
];

export function formatUSD(price: number): string {
  const amount = price.toLocaleString("fr-FR").replace(/\u202f|\u00a0/g, " ");
  return `${amount} $`;
}

const pricesFor = (category: ProductCategory) =>
  shopProducts
    .filter((product) => product.category === category)
    .map(({ label, price }) => ({ label, price: formatUSD(price) }));

export const productPrices = {
  charcuterie: pricesFor("charcuterie"),
  fromagerie: pricesFor("fromagerie"),
};

export const contact = {
  phones: ["0842549469", "0858720302"],
  whatsapp: "243858720302",
  email: "megaloterrysan@gmail.com",
};
