export type Product = { name: string; description: string; pack: string };

export const charcuterie: Product[] = [
  { name: "Saucisses fumées artisanales", description: "Viande sélectionnée, assaisonnement maison et fumage traditionnel lent.", pack: "Barquette sous vide · 500 g / 1 kg" },
  { name: "Merguez & saucisses fraîches", description: "Préparation épicée ou aux herbes fines, embossage calibré en boyau naturel.", pack: "Barquette sous vide · 500 g / 1 kg" },
  { name: "Jambon cuit artisanal", description: "Pièce de viande maigre saumurée, cuite à basse température, tranchée ou entière.", pack: "Tranches 250 g ou pièce entière" },
  { name: "Viandes assaisonnées & spécialités", description: "Découpes marinées et préparations charcutières sur commande pour traiteurs.", pack: "Sous vide · 1 kg et formats B2B" },
];

export const fromagerie: Product[] = [
  { name: "Fromage pressé — meule boule", description: "Pâte demi-dure pressée, affinée avec soin, saveur douce et équilibrée.", pack: "Meule sous vide · 500 g / 1 kg / 2 kg" },
  { name: "Fromage pressé découpé", description: "Portions prêtes à consommer issues de nos meules affinées, texture fondante.", pack: "Portion sous vide · 250 g / 500 g" },
  { name: "Fromage frais & spécialités laitières", description: "Fromage blanc fermier et préparations laitières fraîches pour restauration et ménages.", pack: "Pot hermétique · 250 g / 500 g" },
];

export const allocation = [
  { label: "Équipements de transformation", detail: "Hachoir industriel, mélangeur, poussoir, cuve de fromagerie 100 L et fumoir.", usd: 18500, pct: 28.5 },
  { label: "Aménagement & énergie", detail: "Mise aux normes sanitaires, groupe électrogène 20 kVA et garantie locative.", usd: 16500, pct: 25.4 },
  { label: "Chaîne du froid & vitrine", detail: "Chambre froide, vitrine réfrigérée et machine sous vide.", usd: 14000, pct: 21.5 },
  { label: "Fonds de roulement (3 mois)", detail: "Viandes locales, lait naturel, épices, boyaux et charges de lancement.", usd: 13000, pct: 20.0 },
  { label: "Structure juridique & agréments", detail: "GUCE, RCCM, agréments sanitaires et identité de marque.", usd: 3000, pct: 4.6 },
];

export const contact = {
  phones: ["0842549469", "0858720302"],
  whatsapp: "243858720302",
  email: "megaloterrysan@gmail.com",
  hours: "Lundi au samedi · 08h00 – 18h00",
};
