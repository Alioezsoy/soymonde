// The products. For now they are written here by hand; in the next step
// they come from Shopify (Storefront API). The shape below mirrors what
// Shopify returns, so the pages stay the same.
import type { Localized } from "@/lib/i18n";
import type { Frame } from "./archive";
import { categories, type Gender, type ProductType } from "./categories";
import type { CollectionKey } from "./collections";

export type Size = { label: string; available: boolean };

export const measureKeys = ["length", "chest", "shoulder", "sleeve", "waist", "inseam"] as const;
export type MeasureKey = (typeof measureKeys)[number];
/** The size guide: centimetres, measured flat. One number per size,
    in the same order as the sizes (S, M, L, XL). */
export type Measurements = Partial<Record<MeasureKey, number[]>>;

/** One colour of a product, with its own photos. */
export type Variant = {
  key: string; // short id, used in the bag
  colour: Localized;
  swatch: string; // the colour as a dot
  frames: Frame[]; // first = main image, second = shown on hover
};

export type Product = {
  handle: string;
  title: string;
  price?: number; // CHF. Leave out while the price is not set: shows "Coming soon"
  // the first (or only) colour
  colour: Localized;
  swatch: string;
  frames: Frame[];
  // further colours, if the piece comes in more than one
  otherColours?: Variant[];
  tag?: "new" | "limited";
  preorder?: boolean; // sold as a pre-order: "Pre-order" button and line
  collection?: CollectionKey; // the drop it belongs to
  upcoming?: boolean; // not released yet: cannot be bought, shows "Notify me"
  soldOut?: boolean; // sold out: "Sold out" label, cannot be bought, shows "Notify me"
  // A piece without a price cannot be bought either: it shows "Coming soon".
  // where the piece is filed in the shop (one or several categories)
  types: ProductType[];
  gender: Gender[]; // both = unisex
  basic?: boolean; // also listed under Basics
  sizes: Size[];
  measurements?: Measurements; // shows the size guide on the product page
  details: Localized[];
};

/** All colours of a product, the main one first. */
export const variantsOf = (p: Product): Variant[] => [
  { key: "main", colour: p.colour, swatch: p.swatch, frames: p.frames },
  ...(p.otherColours ?? []),
];

export const getVariant = (p: Product, key?: string) =>
  variantsOf(p).find((v) => v.key === key) ?? variantsOf(p)[0];

/** S to XL. Sizes listed in `notInStock` show the "Notify me" button. */
const sizes = (notInStock: string[] = []): Size[] =>
  ["S", "M", "L", "XL"].map((label) => ({
    label,
    available: !notInStock.includes(label),
  }));


const white: Localized = { en: "White", de: "Weiss", tr: "Beyaz" };
const bone: Localized = { en: "Bone", de: "Bone", tr: "BONE" };
const black: Localized = { en: "Black", de: "Schwarz", tr: "Siyah" };
const grey: Localized = { en: "Grey", de: "Grau", tr: "Gri" };

/** A further colour of a piece, with front and back photos
    in /public/products/<handle>-<key>-01.webp and -02.webp. */
const colourway = (handle: string, title: string, key: "bone" | "black"): Variant => ({
  key,
  colour: key === "bone" ? bone : black,
  swatch: key === "bone" ? "#e6dfcf" : "#111110",
  frames: [
    { src: `/products/${handle}-${key}-01.webp`, alt: `${title} in ${key}, front`, tone: "sand" },
    { src: `/products/${handle}-${key}-02.webp`, alt: `${title} in ${key}, back`, tone: "sand" },
  ],
});

export const products: Product[] = [
  // ── Ghost Collection: the first drop. Not released yet. ──────────────
  // PLACEHOLDER: photos, prices, colours, sizes and details follow.
  {
    handle: "ghost-boxy-tee",
    collection: "ghost",
    preorder: true,
    soldOut: true,
    types: ["tops"],
    gender: ["men", "women"],
    title: "Ghost Boxy Tee", // working name
    price: 55,
    colour: white,
    swatch: "#f4f2ed",
    frames: [
      { src: "/products/ghost-boxy-tee-01.webp", alt: "Ghost Boxy Tee, front", tone: "sand" },
      { src: "/products/ghost-boxy-tee-02.webp", alt: "Ghost Boxy Tee, back with Afterimage print", tone: "sand" },
      { src: "/products/ghost-boxy-tee-03.webp", alt: "Ghost Boxy Tee, print detail", tone: "sand" },
      { src: "/products/ghost-boxy-tee-04.webp", alt: "Ghost Boxy Tee, rib collar", tone: "sand" },
      { src: "/products/ghost-boxy-tee-05.webp", alt: "Ghost Boxy Tee, cloth tag at the side seam", tone: "sand" },
    ],
    otherColours: [colourway("ghost-boxy-tee", "Ghost Boxy Tee", "bone"), colourway("ghost-boxy-tee", "Ghost Boxy Tee", "black")],
    sizes: sizes(),
    details: [
      { en: "Compact boxy fit, slightly dropped shoulder", de: "Kompakter Boxy Fit, leicht überschnittene Schulter", tr: "Kompakt boxy kesim, hafif düşük omuz" },
      { en: "High rib crew neck", de: "Hoher Rippkragen", tr: "Yüksek ribana yaka" },
      { en: "SOYMONDE wordmark on the chest", de: "SOYMONDE Schriftzug auf der Brust", tr: "Göğüste SOYMONDE yazısı" },
      { en: "Afterimage print on the back", de: "Afterimage-Print auf dem Rücken", tr: "Sırtta Afterimage baskı" },
      { en: "Cloth tag with monogram at the side seam", de: "Stofflabel mit Monogramm an der Seitennaht", tr: "Yan dikişte monogramlı kumaş etiket" },
      { en: "100% cotton", de: "100% Baumwolle", tr: "%100 pamuk" },
    ],
  },
  {
    handle: "ghost-oversized-tee",
    collection: "ghost",
    preorder: true,
    types: ["tops"],
    gender: ["men", "women"],
    title: "Ghost Oversized Tee", // working name
    price: 49,
    colour: white,
    swatch: "#f4f2ed",
    frames: [
      { src: "/products/ghost-oversized-tee-01.webp", alt: "Ghost Oversized Tee, front", tone: "sand" },
      { src: "/products/ghost-oversized-tee-02.webp", alt: "Ghost Oversized Tee, back with stitched circle", tone: "sand" },
      { src: "/products/ghost-oversized-tee-03.webp", alt: "Ghost Oversized Tee, circle detail", tone: "sand" },
      { src: "/products/ghost-oversized-tee-04.webp", alt: "Ghost Oversized Tee, rib collar", tone: "sand" },
      { src: "/products/ghost-oversized-tee-05.webp", alt: "Ghost Oversized Tee, cloth tag at the side seam", tone: "sand" },
    ],
    otherColours: [colourway("ghost-oversized-tee", "Ghost Oversized Tee", "bone"), colourway("ghost-oversized-tee", "Ghost Oversized Tee", "black")],
    sizes: sizes(),
    details: [
      { en: "Oversized fit, dropped shoulder", de: "Oversized geschnitten, überschnittene Schulter", tr: "Oversize kesim, düşük omuz" },
      { en: "SOYMONDE wordmark on the chest", de: "SOYMONDE Schriftzug auf der Brust", tr: "Göğüste SOYMONDE yazısı" },
      { en: "Tonal circle on the back, built from stitched segments", de: "Ton-in-Ton Kreis auf dem Rücken aus aufgenähten Segmenten", tr: "Sırtta dikili parçalardan ton sür ton daire" },
      { en: "Cloth tag with monogram at the side seam", de: "Stofflabel mit Monogramm an der Seitennaht", tr: "Yan dikişte monogramlı kumaş etiket" },
      { en: "100% cotton", de: "100% Baumwolle", tr: "%100 pamuk" },
    ],
  },
  {
    handle: "ghost-longsleeve",
    collection: "ghost",
    preorder: true,
    soldOut: true,
    types: ["tops"],
    gender: ["men", "women"],
    title: "Ghost Longsleeve", // working name
    price: 59,
    colour: white,
    swatch: "#f4f2ed",
    frames: [
      { src: "/products/ghost-longsleeve-01.webp", alt: "Ghost Longsleeve, front", tone: "sand" },
      { src: "/products/ghost-longsleeve-02.webp", alt: "Ghost Longsleeve, back", tone: "sand" },
      { src: "/products/ghost-longsleeve-03.webp", alt: "Ghost Longsleeve, smoke print on the sleeve", tone: "sand" },
      { src: "/products/ghost-longsleeve-04.webp", alt: "Ghost Longsleeve, rib collar", tone: "sand" },
      { src: "/products/ghost-longsleeve-05.webp", alt: "Ghost Longsleeve, cloth tag at the side seam", tone: "sand" },
    ],
    sizes: sizes(),
    details: [
      { en: "Dropped shoulder, long sleeves", de: "Überschnittene Schulter, lange Ärmel", tr: "Düşük omuz, uzun kol" },
      { en: "High rib crew neck", de: "Hoher Rippkragen", tr: "Yüksek ribana yaka" },
      { en: "SOYMONDE wordmark on the chest", de: "SOYMONDE Schriftzug auf der Brust", tr: "Göğüste SOYMONDE yazısı" },
      { en: "Smoke print on both sleeves", de: "Rauch-Print auf beiden Ärmeln", tr: "İki kolda duman baskı" },
      { en: "Cloth tag with monogram at the side seam", de: "Stofflabel mit Monogramm an der Seitennaht", tr: "Yan dikişte monogramlı kumaş etiket" },
      { en: "100% cotton", de: "100% Baumwolle", tr: "%100 pamuk" },
    ],
  },
  {
    handle: "ghost-zip-jacket",
    collection: "ghost",
    preorder: true,
    soldOut: true,
    types: ["sweats", "jackets"],
    gender: ["men", "women"],
    title: "Ghost Zip Jacket", // working name
    price: 94,
    colour: white,
    swatch: "#f4f2ed",
    frames: [
      { src: "/products/ghost-zip-jacket-01.webp", alt: "Ghost Zip Jacket, front", tone: "sand" },
      { src: "/products/ghost-zip-jacket-02.webp", alt: "Ghost Zip Jacket, back with leather patch", tone: "sand" },
      { src: "/products/ghost-zip-jacket-03.webp", alt: "Ghost Zip Jacket, zip with monogram puller", tone: "sand" },
      { src: "/products/ghost-zip-jacket-04.webp", alt: "Ghost Zip Jacket, leather patch with metal plate", tone: "sand" },
      { src: "/products/ghost-zip-jacket-05.webp", alt: "Ghost Zip Jacket, kangaroo pocket", tone: "sand" },
    ],
    otherColours: [colourway("ghost-zip-jacket", "Ghost Zip Jacket", "black")],
    sizes: sizes(),
    details: [
      { en: "Hooded, full zip with monogram puller", de: "Mit Kapuze, durchgehender Reissverschluss mit Monogramm-Zipper", tr: "Kapüşonlu, monogramlı fermuar çekeceği" },
      { en: "Elastic hem and cuffs", de: "Elastischer Saum und Bündchen", tr: "Lastikli etek ve manşetler" },
      { en: "SOYMONDE wordmark on the chest", de: "SOYMONDE Schriftzug auf der Brust", tr: "Göğüste SOYMONDE yazısı" },
      { en: "Leather patch with metal monogram plate on the back", de: "Lederpatch mit Metallplakette und Monogramm auf dem Rücken", tr: "Sırtta metal monogram plakalı deri arma" },
      { en: "Kangaroo pocket", de: "Kängurutasche", tr: "Kanguru cep" },
    ],
  },
  {
    handle: "ghost-joggers",
    collection: "ghost",
    preorder: true,
    soldOut: true,
    types: ["bottoms"],
    gender: ["men", "women"],
    title: "Ghost Joggers", // working name
    price: 79,
    colour: white,
    swatch: "#f4f2ed",
    frames: [
      { src: "/products/ghost-joggers-01.webp", alt: "Ghost Joggers, front", tone: "sand" },
      { src: "/products/ghost-joggers-02.webp", alt: "Ghost Joggers, back", tone: "sand" },
      { src: "/products/ghost-joggers-03.webp", alt: "Ghost Joggers, smoke print on the leg", tone: "sand" },
      { src: "/products/ghost-joggers-04.webp", alt: "Ghost Joggers, cloth tag at the waist", tone: "sand" },
      { src: "/products/ghost-joggers-05.webp", alt: "Ghost Joggers, open hem with smoke print", tone: "sand" },
    ],
    otherColours: [colourway("ghost-joggers", "Ghost Joggers", "black")],
    sizes: sizes(),
    details: [
      { en: "Wide, straight leg with an open hem", de: "Weites, gerades Bein mit offenem Saum", tr: "Geniş, düz paça" },
      { en: "Elastic waistband, side pockets", de: "Elastischer Bund, seitliche Taschen", tr: "Lastikli bel, yan cepler" },
      { en: "SOYMONDE wordmark on the front", de: "SOYMONDE Schriftzug vorne", tr: "Önde SOYMONDE yazısı" },
      { en: "Smoke print on both legs", de: "Rauch-Print auf beiden Beinen", tr: "İki bacakta duman baskı" },
      { en: "Cloth tag with monogram at the waist", de: "Stofflabel mit Monogramm am Bund", tr: "Belde monogramlı kumaş etiket" },
    ],
  },
  // ── Pieces outside the drop ─────────────────────────────────────────
  {
    handle: "cotton-candy-oversized-tee",
    types: ["tops"],
    gender: ["men", "women"],
    title: "Cotton Candy Oversized Tee",
    price: 49,
    colour: black,
    swatch: "#111110",
    frames: [
      { src: "/products/cotton-candy-oversized-tee-black-01.webp", alt: "Cotton Candy Oversized Tee in black, front", tone: "sand" },
      { src: "/products/cotton-candy-oversized-tee-black-02.webp", alt: "Cotton Candy Oversized Tee in black, back with cotton candy print", tone: "sand" },
    ],
    // shown first in black; white is the second colour
    otherColours: [
      {
        key: "white",
        colour: white,
        swatch: "#f4f2ed",
        frames: [
          { src: "/products/cotton-candy-oversized-tee-01.webp", alt: "Cotton Candy Oversized Tee in white, front", tone: "sand" },
          { src: "/products/cotton-candy-oversized-tee-02.webp", alt: "Cotton Candy Oversized Tee in white, back with cotton candy print", tone: "sand" },
        ],
      },
    ],
    sizes: sizes(),
    details: [
      { en: "Oversized fit, dropped shoulder", de: "Oversized geschnitten, überschnittene Schulter", tr: "Oversize kesim, düşük omuz" },
      { en: "High rib crew neck", de: "Hoher Rippkragen", tr: "Yüksek ribana yaka" },
      { en: "SOYMONDE and COTTON CANDY on the chest", de: "SOYMONDE und COTTON CANDY auf der Brust", tr: "Göğüste SOYMONDE ve COTTON CANDY yazısı" },
      { en: "Large cotton candy print on the back, with a SOYMONDE ribbon", de: "Grosser Cotton-Candy-Print auf dem Rücken mit SOYMONDE-Band", tr: "Sırtta SOYMONDE kurdeleli büyük pamuk şeker baskı" },
      { en: "100% cotton", de: "100% Baumwolle", tr: "%100 pamuk" },
    ],
  },
  {
    handle: "cotton-candy-longsleeve",
    types: ["tops"],
    gender: ["men", "women"],
    title: "Cotton Candy Longsleeve",
    price: 59,
    colour: black,
    swatch: "#111110",
    frames: [
      { src: "/products/cotton-candy-longsleeve-black-01.webp", alt: "Cotton Candy Longsleeve in black, front", tone: "sand" },
      { src: "/products/cotton-candy-longsleeve-black-02.webp", alt: "Cotton Candy Longsleeve in black, back with cotton candy print", tone: "sand" },
    ],
    // shown first in black; white is the second colour
    otherColours: [
      {
        key: "white",
        colour: white,
        swatch: "#f4f2ed",
        frames: [
          { src: "/products/cotton-candy-longsleeve-01.webp", alt: "Cotton Candy Longsleeve in white, front", tone: "sand" },
          { src: "/products/cotton-candy-longsleeve-02.webp", alt: "Cotton Candy Longsleeve in white, back with cotton candy print", tone: "sand" },
        ],
      },
    ],
    sizes: sizes(),
    details: [
      { en: "Oversized fit, dropped shoulder, long sleeves", de: "Oversized geschnitten, überschnittene Schulter, lange Ärmel", tr: "Oversize kesim, düşük omuz, uzun kol" },
      { en: "High rib crew neck", de: "Hoher Rippkragen", tr: "Yüksek ribana yaka" },
      { en: "SOYMONDE and COTTON CANDY on the chest", de: "SOYMONDE und COTTON CANDY auf der Brust", tr: "Göğüste SOYMONDE ve COTTON CANDY yazısı" },
      { en: "Large cotton candy print on the back, with a SOYMONDE ribbon", de: "Grosser Cotton-Candy-Print auf dem Rücken mit SOYMONDE-Band", tr: "Sırtta SOYMONDE kurdeleli büyük pamuk şeker baskı" },
      { en: "100% cotton", de: "100% Baumwolle", tr: "%100 pamuk" },
    ],
  },
  {
    handle: "royal-flush-oversized-tee",
    types: ["tops"],
    gender: ["men", "women"],
    title: "Royal Flush Oversized Tee",
    price: 49,
    colour: black,
    swatch: "#111110",
    // the back comes first
    frames: [
      { src: "/products/royal-flush-oversized-tee-black-02.webp", alt: "Royal Flush Oversized Tee in black, back with royal flush print", tone: "sand" },
      { src: "/products/royal-flush-oversized-tee-black-01.webp", alt: "Royal Flush Oversized Tee in black, front", tone: "sand" },
    ],
    otherColours: [
      {
        key: "white",
        colour: white,
        swatch: "#f4f2ed",
        frames: [
          { src: "/products/royal-flush-oversized-tee-02.webp", alt: "Royal Flush Oversized Tee in white, back with royal flush print", tone: "sand" },
          { src: "/products/royal-flush-oversized-tee-01.webp", alt: "Royal Flush Oversized Tee in white, front", tone: "sand" },
        ],
      },
    ],
    sizes: sizes(),
    details: [
      { en: "Oversized fit, dropped shoulder", de: "Oversized geschnitten, überschnittene Schulter", tr: "Oversize kesim, düşük omuz" },
      { en: "High rib crew neck", de: "Hoher Rippkragen", tr: "Yüksek ribana yaka" },
      { en: "SOYMONDE wordmark on the chest", de: "SOYMONDE Schriftzug auf der Brust", tr: "Göğüste SOYMONDE yazısı" },
      { en: "Royal flush print on the back: five cards with the SOYMONDE monogram, ROYAL FLUSH, AGAINST ALL ODDS.", de: "Royal-Flush-Print auf dem Rücken: fünf Karten mit SOYMONDE-Monogramm, ROYAL FLUSH, AGAINST ALL ODDS.", tr: "Sırtta royal flush baskı: SOYMONDE monogramlı beş kart, ROYAL FLUSH, AGAINST ALL ODDS." },
      { en: "100% cotton", de: "100% Baumwolle", tr: "%100 pamuk" },
    ],
  },
  {
    handle: "royal-flush-longsleeve",
    types: ["tops"],
    gender: ["men", "women"],
    title: "Royal Flush Longsleeve",
    price: 59,
    colour: black,
    swatch: "#111110",
    // the back comes first
    frames: [
      { src: "/products/royal-flush-longsleeve-black-02.webp", alt: "Royal Flush Longsleeve in black, back with royal flush print", tone: "sand" },
      { src: "/products/royal-flush-longsleeve-black-01.webp", alt: "Royal Flush Longsleeve in black, front", tone: "sand" },
    ],
    otherColours: [
      {
        key: "white",
        colour: white,
        swatch: "#f4f2ed",
        frames: [
          { src: "/products/royal-flush-longsleeve-02.webp", alt: "Royal Flush Longsleeve in white, back with royal flush print", tone: "sand" },
          { src: "/products/royal-flush-longsleeve-01.webp", alt: "Royal Flush Longsleeve in white, front", tone: "sand" },
        ],
      },
    ],
    sizes: sizes(),
    details: [
      { en: "Oversized fit, dropped shoulder, long sleeves", de: "Oversized geschnitten, überschnittene Schulter, lange Ärmel", tr: "Oversize kesim, düşük omuz, uzun kol" },
      { en: "High rib crew neck", de: "Hoher Rippkragen", tr: "Yüksek ribana yaka" },
      { en: "SOYMONDE wordmark on the chest", de: "SOYMONDE Schriftzug auf der Brust", tr: "Göğüste SOYMONDE yazısı" },
      { en: "Royal flush print on the back: five cards with the SOYMONDE monogram, ROYAL FLUSH, AGAINST ALL ODDS.", de: "Royal-Flush-Print auf dem Rücken: fünf Karten mit SOYMONDE-Monogramm, ROYAL FLUSH, AGAINST ALL ODDS.", tr: "Sırtta royal flush baskı: SOYMONDE monogramlı beş kart, ROYAL FLUSH, AGAINST ALL ODDS." },
      { en: "100% cotton", de: "100% Baumwolle", tr: "%100 pamuk" },
    ],
  },
  {
    handle: "wide-leg-joggers-black",
    upcoming: true, // not here yet: "Coming soon", no price, "Notify me"
    types: ["bottoms"],
    gender: ["men", "women"],
    title: "Wide Leg Joggers Black",
    colour: black,
    swatch: "#111110",
    frames: [
      { src: "/products/wide-leg-joggers-black-01.webp", alt: "Wide Leg Joggers Black, front", tone: "sand" },
      { src: "/products/wide-leg-joggers-black-02.webp", alt: "Wide Leg Joggers Black, back", tone: "sand" },
    ],
    sizes: sizes(),
    details: [
      { en: "Wide leg, relaxed fit", de: "Weites Bein, lockerer Schnitt", tr: "Geniş paça, rahat kesim" },
      { en: "Elastic waistband with drawstring", de: "Elastischer Bund mit Kordelzug", tr: "Bağcıklı lastikli bel" },
      { en: "Textured fleece with raw, frayed edges along the seams and hems", de: "Strukturierter Fleece mit offenen, ausgefransten Kanten an Nähten und Saum", tr: "Dikiş ve paçalarda ham, saçaklı kenarlı dokulu polar" },
      { en: "SOYMONDE print on the front", de: "SOYMONDE Print vorne", tr: "Önde SOYMONDE baskı" },
      { en: "Two side pockets, two back pockets", de: "Zwei Seitentaschen, zwei Gesässtaschen", tr: "İki yan cep, iki arka cep" },
    ],
  },
  {
    handle: "wide-leg-joggers-grey",
    upcoming: true, // not here yet: "Coming soon", no price, "Notify me"
    types: ["bottoms"],
    gender: ["men", "women"],
    title: "Wide Leg Joggers Grey",
    colour: grey,
    swatch: "#9b9b98",
    frames: [
      { src: "/products/wide-leg-joggers-grey-01.webp", alt: "Wide Leg Joggers Grey, front", tone: "sand" },
      { src: "/products/wide-leg-joggers-grey-02.webp", alt: "Wide Leg Joggers Grey, back", tone: "sand" },
    ],
    sizes: sizes(),
    details: [
      { en: "Wide leg, relaxed fit", de: "Weites Bein, lockerer Schnitt", tr: "Geniş paça, rahat kesim" },
      { en: "Elastic waistband with drawstring", de: "Elastischer Bund mit Kordelzug", tr: "Bağcıklı lastikli bel" },
      { en: "Textured fleece with raw, frayed edges along the seams and hems", de: "Strukturierter Fleece mit offenen, ausgefransten Kanten an Nähten und Saum", tr: "Dikiş ve paçalarda ham, saçaklı kenarlı dokulu polar" },
      { en: "SOYMONDE print on the front", de: "SOYMONDE Print vorne", tr: "Önde SOYMONDE baskı" },
      { en: "Two side pockets, two back pockets", de: "Zwei Seitentaschen, zwei Gesässtaschen", tr: "İki yan cep, iki arka cep" },
    ],
  },
];

/** Categories that hold at least one piece; empty ones are not shown. */
export const activeCategories = categories.filter((c) =>
  c.key === "basics" ? products.some((p) => p.basic) : products.some((p) => p.types.includes(c.key)),
);

/** Whether the piece can be put in the bag (it needs a price). */
export const canBuy = (p: Product) => p.price !== undefined && !p.upcoming && !p.soldOut;

export function getProduct(handle: string) {
  return products.find((p) => p.handle === handle);
}

export const inCollection = (key: CollectionKey) =>
  products.filter((p) => p.collection === key);

