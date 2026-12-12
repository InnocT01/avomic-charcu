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

export const productPrices = {
  charcuterie: [
    { label: "Paquet de saucisses — 400 g", price: "5 $" },
    { label: "Saucisse — 1 kg", price: "12 $" },
  ],
  fromagerie: [
    { label: "Paquet de fromage — 250 g", price: "5 $" },
    { label: "Boule de fromage", price: "15 $" },
  ],
};

export const contact = {
  phones: ["0842549469", "0858720302"],
  whatsapp: "243858720302",
  email: "megaloterrysan@gmail.com",
};
