/** Curated photos (in /public/photos), alt text verified against actual image
 *  content (the source filenames are not reliable). */

export type Photo = { src: string; alt: string };

export const heroPhoto: Photo = {
  src: "/photos/hero-table.jpg",
  alt: "An overhead spread of Pedro's dishes: chips, queso, and a birria bowl.",
};

/** Home "Las Favoritas" zig-zag feature rail. Prices are real where on the menu;
 *  quesabirria is not on the transcribed lunch menu so it carries no price. */
export type Feature = { n: string; name: string; desc: string; price?: string; src: string; alt: string };

export const featureRail: Feature[] = [
  {
    n: "01",
    name: "Fish & Shrimp Tacos",
    desc: "Three tacos with crisp slaw and chipotle crema, soft or hard shell.",
    price: "14.99",
    src: "/photos/tacos.jpg",
    alt: "Crispy fish tacos topped with slaw.",
  },
  {
    n: "02",
    name: "Quesabirria",
    desc: "Griddled birria tacos with melted cheese and rich consommé for dipping.",
    src: "/photos/nachos.jpg",
    alt: "Quesabirria tacos with a side of consommé.",
  },
  {
    n: "03",
    name: "Smothered Burrito",
    desc: "A flour tortilla stuffed, then smothered in cheese sauce and red sauce over rice.",
    price: "12.99",
    src: "/photos/burrito.jpg",
    alt: "A smothered burrito served over rice.",
  },
  {
    n: "04",
    name: "Sizzling Fajitas",
    desc: "Chicken, steak, shrimp or the full trio with peppers and onions, served loud.",
    price: "14.99",
    src: "/photos/fajitas-skillet.jpg",
    alt: "Sizzling fajitas with grilled meat, peppers and onions.",
  },
];

/** Editorial masonry "Plates" contact sheet. */
export const gallery: Photo[] = [
  { src: "/photos/dining-room.jpg", alt: "The dining room at Pedro's." },
  { src: "/photos/queso.jpg", alt: "A flight of fresh-squeezed margaritas." },
  { src: "/photos/enchiladas.jpg", alt: "A sizzling skillet of Mexican favorites." },
  { src: "/photos/exterior-dusk.jpg", alt: "Pedro's on N MacArthur Drive at dusk." },
  { src: "/photos/street-tacos.jpg", alt: "The agave bar, pouring tequila and cold beer." },
  { src: "/photos/margaritas.jpg", alt: "Strawberry and lime margaritas side by side." },
  { src: "/photos/burger.jpg", alt: "Pedro's Mexican burger with steak fries." },
  { src: "/photos/staff-drinks.jpg", alt: "A member of the team with fresh margaritas." },
];
