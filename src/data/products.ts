/**
 * ─────────────────────────────────────────────────────────────
 *  DIK ATELIER — PRODUCT CATALOGUE
 * ─────────────────────────────────────────────────────────────
 *  This is the single place to edit the store's products.
 *
 *  To add a product, copy any entry in `products` below and change:
 *    - id / slug   → must be unique (slug is used in the URL)
 *    - section     → "traditional" or "western"
 *    - category    → one of the category slugs listed in `categories`
 *    - price       → in rupees (whole number, no commas)
 *    - images      → full image URLs (first image is the main one)
 *    - sizes       → the sizes you stock
 *    - isNew       → true to show it in "New Arrivals" on the home page
 *
 *  Images: placeholders come from Unsplash. Replace them with your own
 *  photo URLs, or put files in /public/products and use "/products/name.jpg".
 *  (If you use a new image host, add it to next.config.mjs → images.remotePatterns.)
 * ─────────────────────────────────────────────────────────────
 */

export type Section = "traditional" | "western";

export type Product = {
  id: string;
  slug: string;
  name: string;
  section: Section;
  category: string;
  price: number;
  compareAtPrice?: number;
  colour: string;
  images: string[];
  description: string;
  fabric: string;
  care: string[];
  sizes: string[];
  isNew?: boolean;
};

export type Category = { slug: string; name: string };

export const sections: Record<
  Section,
  { name: string; tagline: string; intro: string; image: string }
> = {
  traditional: {
    name: "Traditional",
    tagline: "Heirlooms in the making",
    intro:
      "Handwoven silks, hand-embroidered lehengas and quietly opulent suits — made with India's master artisans for the moments you'll remember.",
    image: img("1617627143750-d86bc21e42bb", "&w=1600&h=2000"),
  },
  western: {
    name: "Western",
    tagline: "Modern silhouettes, considered tailoring",
    intro:
      "Fluid dresses, sharp tailoring and easy separates in natural fabrics — designed in our studio to be worn, loved and kept.",
    image: img("1566174053879-31528523f8ae", "&w=1600&h=2000"),
  },
};

export const categories: Record<Section, Category[]> = {
  traditional: [
    { slug: "sarees", name: "Sarees" },
    { slug: "lehengas", name: "Lehengas" },
    { slug: "salwar-suits", name: "Salwar Suits" },
    { slug: "kurtis", name: "Kurtis" },
  ],
  western: [
    { slug: "dresses", name: "Dresses" },
    { slug: "tops-shirts", name: "Tops & Shirts" },
    { slug: "co-ord-sets", name: "Co-ord Sets" },
    { slug: "skirts", name: "Skirts" },
    { slug: "jackets", name: "Jackets" },
  ],
};

/** Builds an Unsplash image URL. `extra` can add or override query params (e.g. "&w=1600&h=2000"). */
function img(id: string, extra = "") {
  const params = new URLSearchParams({ auto: "format", fit: "crop", w: "1200", h: "1600", q: "80" });
  new URLSearchParams(extra.replace(/^&/, "")).forEach((value, key) => params.set(key, value));
  return `https://images.unsplash.com/photo-${id}?${params.toString()}`;
}

/** A close-up crop of the same photo, used as a "detail" shot in galleries. */
function detail(id: string) {
  return img(id, "&crop=focalpoint&fp-x=0.5&fp-y=0.55&fp-z=1.9");
}

// Placeholder photo IDs (Unsplash)
const P = {
  sareePlum: "1610030469983-98e550d6193c",
  anarkaliIvory: "1583391733956-3750e0ff4e8b",
  silkRuby: "1617627143750-d86bc21e42bb",
  lehengaFloral: "1622122201714-77da0ca8e5d2",
  kurtaEmerald: "1597983073493-88cd35cf93b0",
  sareeMint: "1609748340041-f5d61e061ebc",
  jewellery: "1606760227091-3dd870d97f1d",
  gownScarlet: "1595777457583-95e059d581b8",
  ruffleSet: "1515372039744-b8f02a3ae446",
  wrapMaxi: "1539008835657-9e8e9680c956",
  floralDress: "1496747611176-843222e1e57c",
  leatherJacket: "1551028719-00167b16eac5",
  bomber: "1591047139829-d91aecb6caea",
  embroideredTop: "1564257631407-4deb1f99d992",
  stripedShirt: "1583496661160-fb5886a0aaaa",
  redDress: "1572804013309-59a88b7e92f1",
  redGown: "1612336307429-8a898d10e223",
  wineMidi: "1585487000160-6ebcfceb0d03",
  tealMaxi: "1609357605129-26f69add5d6e",
  greyDress: "1617922001439-4a2e6562f328",
  stripedTrousers: "1509631179647-0177331693ae",
  plaidBlazer: "1485968579580-b6d095142e6e",
  wool: "1554412933-514a83d2f3c8",
  blackSkirt: "1550639525-c97d455acf70",
  blouseBlush: "1581044777550-4cfa60707c03",
  plumGown: "1566174053879-31528523f8ae",
  pleatedSkirt: "1577900232427-18219b9166a0",
  whiteTee: "1598554747436-c9293d6a588f",
  denim: "1621184455862-c163dfb30e0f",
  rail: "1490481651871-ab68de25d43d",
  railBlush: "1585914924626-15adac1e6402",
};

/** Images used on the home page and info pages. */
export const siteImages = {
  hero: img(P.lehengaFloral, "&w=2400&h=1500&crop=faces"),
  story: img(P.rail, "&w=1600&h=1800"),
  about: img(P.railBlush, "&w=1600&h=1200"),
  contact: img(P.blouseBlush, "&w=1200&h=1500"),
};

const traditionalSizes = ["XS", "S", "M", "L", "XL", "XXL"];
const westernSizes = ["XS", "S", "M", "L", "XL"];

const silkCare = ["Dry clean only", "Store folded in a muslin cloth", "Refold every few months to protect the zari"];
const cottonCare = ["Gentle hand wash in cold water", "Dry in shade", "Warm iron on the reverse"];
const embroideredCare = ["Dry clean only", "Store flat or on a padded hanger", "Steam lightly; do not iron directly on embroidery"];
const westernCare = ["Machine wash cold on a delicate cycle", "Do not tumble dry", "Cool iron if needed"];
const delicateCare = ["Dry clean recommended", "Hang to air between wears", "Steam to release creases"];

export const products: Product[] = [
  // ───────────────────────────── TRADITIONAL ─────────────────────────────
  {
    id: "t-01",
    slug: "aranya-kanjivaram-silk-saree",
    name: "Aranya Kanjivaram Silk Saree",
    section: "traditional",
    category: "sarees",
    price: 48500,
    colour: "Plum & Antique Gold",
    images: [img(P.sareePlum), detail(P.sareePlum), img(P.jewellery)],
    description:
      "Woven in Kanchipuram on a three-shuttle loom, Aranya pairs a deep plum body with a contrast temple border and a richly worked pallu in antique gold zari. Comes with an unstitched blouse piece.",
    fabric: "Pure mulberry silk with silver-gilt zari · 6.3 m including 0.8 m blouse piece",
    care: silkCare,
    sizes: ["Free Size"],
    isNew: true,
  },
  {
    id: "t-02",
    slug: "meera-tissue-organza-saree",
    name: "Meera Tissue Organza Saree",
    section: "traditional",
    category: "sarees",
    price: 32800,
    colour: "Sage Mint",
    images: [img(P.sareeMint), detail(P.sareeMint), img(P.jewellery, "&crop=entropy")],
    description:
      "Airy and luminous, Meera is a sheer tissue organza with a scalloped gota border and scattered hand-stitched sequins. A light, graceful drape for day weddings and festive lunches.",
    fabric: "Silk tissue organza with gota patti border · 6.2 m including blouse piece",
    care: embroideredCare,
    sizes: ["Free Size"],
  },
  {
    id: "t-03",
    slug: "rukmini-banarasi-katan-saree",
    name: "Rukmini Banarasi Katan Saree",
    section: "traditional",
    category: "sarees",
    price: 62000,
    compareAtPrice: 68000,
    colour: "Ruby & Magenta",
    images: [img(P.silkRuby), detail(P.silkRuby), img(P.sareePlum, "&crop=top")],
    description:
      "A Banarasi heirloom woven over three weeks — katan silk with a dense kadhua jaal of marigolds and a broad gold border. Made to be passed down.",
    fabric: "Pure katan silk with real zari · 6.3 m including blouse piece",
    care: silkCare,
    sizes: ["Free Size"],
  },
  {
    id: "t-04",
    slug: "gulnaar-hand-embroidered-lehenga",
    name: "Gulnaar Hand-Embroidered Lehenga",
    section: "traditional",
    category: "lehengas",
    price: 145000,
    colour: "Blush & Fuchsia Floral",
    images: [img(P.lehengaFloral), detail(P.lehengaFloral), img(P.jewellery)],
    description:
      "A twelve-kali skirt in printed raw silk, worked by hand with resham, dabka and pearls. Paired with a structured blouse and a soft net dupatta edged in scalloped lace.",
    fabric: "Raw silk skirt and blouse, net dupatta · can-can lining included",
    care: embroideredCare,
    sizes: traditionalSizes,
    isNew: true,
  },
  {
    id: "t-05",
    slug: "shahzadi-bridal-lehenga",
    name: "Shahzadi Bridal Lehenga",
    section: "traditional",
    category: "lehengas",
    price: 245000,
    colour: "Rani Pink & Gold",
    images: [img(P.silkRuby, "&crop=faces"), detail(P.silkRuby), img(P.lehengaFloral, "&crop=top")],
    description:
      "Our signature bridal piece: brocade silk in rani pink, hand-finished with zardozi, nakshi and sequins over 400 artisan hours. Includes a double dupatta set.",
    fabric: "Brocade silk with zardozi embroidery · velvet-lined blouse, two dupattas",
    care: embroideredCare,
    sizes: traditionalSizes,
  },
  {
    id: "t-06",
    slug: "noor-mirror-work-lehenga",
    name: "Noor Mirror-Work Lehenga",
    section: "traditional",
    category: "lehengas",
    price: 86500,
    colour: "Emerald & Coral",
    images: [img(P.kurtaEmerald, "&crop=faces"), detail(P.kurtaEmerald), img(P.jewellery, "&crop=entropy")],
    description:
      "Inspired by the courtyards of Kutch — a flared georgette lehenga with abhla mirror work and hand-done thread embroidery. Light enough to dance in all night.",
    fabric: "Georgette with cotton lining · mirror and thread embroidery",
    care: embroideredCare,
    sizes: traditionalSizes,
  },
  {
    id: "t-07",
    slug: "zoya-chikankari-anarkali-suit",
    name: "Zoya Chikankari Anarkali Suit",
    section: "traditional",
    category: "salwar-suits",
    price: 24500,
    colour: "Ivory",
    images: [img(P.anarkaliIvory), detail(P.anarkaliIvory), img(P.sareeMint, "&crop=top")],
    description:
      "A floor-length anarkali in ivory georgette, hand-embroidered in Lucknow with shadow-work chikankari. Comes with a churidar and a mul-mul dupatta.",
    fabric: "Georgette kurta, cotton-silk churidar, mul-mul dupatta",
    care: embroideredCare,
    sizes: traditionalSizes,
    isNew: true,
  },
  {
    id: "t-08",
    slug: "aaira-silk-sharara-set",
    name: "Aaira Silk Sharara Set",
    section: "traditional",
    category: "salwar-suits",
    price: 28900,
    colour: "Emerald",
    images: [img(P.kurtaEmerald), detail(P.kurtaEmerald), img(P.anarkaliIvory, "&crop=top")],
    description:
      "A short kurta with a sweetheart neckline in emerald chanderi, paired with a flared sharara and a printed silk dupatta. Effortless sangeet dressing.",
    fabric: "Chanderi silk kurta, silk sharara, printed silk dupatta",
    care: delicateCare,
    sizes: traditionalSizes,
  },
  {
    id: "t-09",
    slug: "inaya-straight-cut-suit",
    name: "Inaya Straight-Cut Suit",
    section: "traditional",
    category: "salwar-suits",
    price: 14500,
    colour: "Mint & Silver",
    images: [img(P.sareeMint, "&crop=faces"), detail(P.sareeMint), img(P.anarkaliIvory)],
    description:
      "A long straight kurta with a delicate silver kamdani yoke, slim cigarette pants and a sheer organza dupatta. Polished enough for festivities, easy enough for everyday.",
    fabric: "Cotton-silk kurta and pants, organza dupatta",
    care: cottonCare,
    sizes: traditionalSizes,
  },
  {
    id: "t-10",
    slug: "saanjh-hand-block-print-kurti",
    name: "Saanjh Hand-Block Print Kurti",
    section: "traditional",
    category: "kurtis",
    price: 4800,
    colour: "Indigo & Rust",
    images: [img(P.kurtaEmerald, "&crop=top"), detail(P.kurtaEmerald), img(P.sareePlum, "&crop=entropy")],
    description:
      "Hand-block printed in Bagru with natural dyes, Saanjh is an A-line kurti with a mandarin collar, pin-tucks and side pockets. A daily favourite.",
    fabric: "100% cotton mul · natural dyes",
    care: cottonCare,
    sizes: traditionalSizes,
    isNew: true,
  },
  {
    id: "t-11",
    slug: "nazm-chanderi-angrakha-kurti",
    name: "Nazm Chanderi Angrakha Kurti",
    section: "traditional",
    category: "kurtis",
    price: 7900,
    colour: "Pearl White",
    images: [img(P.anarkaliIvory, "&crop=top"), detail(P.anarkaliIvory), img(P.jewellery)],
    description:
      "An angrakha-style wrap kurti in chanderi with delicate gota detailing and tassel ties. Pairs beautifully with palazzos or a straight pant.",
    fabric: "Chanderi silk-cotton with cotton lining",
    care: delicateCare,
    sizes: traditionalSizes,
  },
  {
    id: "t-12",
    slug: "tara-mul-cotton-kurti",
    name: "Tara Mul Cotton Kurti",
    section: "traditional",
    category: "kurtis",
    price: 4200,
    colour: "Sage",
    images: [img(P.sareeMint, "&crop=top"), detail(P.sareeMint), img(P.kurtaEmerald)],
    description:
      "Soft as a second skin — a relaxed mul-mul kurti with hand-embroidered French knots at the yoke and a gently flared hem.",
    fabric: "100% cotton mul-mul",
    care: cottonCare,
    sizes: traditionalSizes,
  },

  // ─────────────────────────────── WESTERN ───────────────────────────────
  {
    id: "w-01",
    slug: "seraphine-silk-satin-gown",
    name: "Seraphine Silk Satin Gown",
    section: "western",
    category: "dresses",
    price: 24500,
    colour: "Scarlet",
    images: [img(P.gownScarlet), detail(P.gownScarlet), img(P.redGown)],
    description:
      "A bias-cut floor-length gown in fluid satin with a cowl back and a sweeping hem that moves beautifully. Evening dressing, distilled.",
    fabric: "Silk-blend satin · fully lined",
    care: delicateCare,
    sizes: westernSizes,
    isNew: true,
  },
  {
    id: "w-02",
    slug: "camille-tea-dress",
    name: "Camille Tea Dress",
    section: "western",
    category: "dresses",
    price: 12800,
    colour: "Poppy Red",
    images: [img(P.redDress), detail(P.redDress), img(P.wineMidi)],
    description:
      "A fit-and-flare midi with a wrap neckline, flutter sleeves and a self-tie belt. Cut from crisp cotton poplin for summer garden parties.",
    fabric: "100% cotton poplin",
    care: westernCare,
    sizes: westernSizes,
  },
  {
    id: "w-03",
    slug: "violette-off-shoulder-dress",
    name: "Violette Off-Shoulder Dress",
    section: "western",
    category: "dresses",
    price: 18900,
    colour: "Aubergine",
    images: [img(P.plumGown), detail(P.plumGown), img(P.wineMidi, "&crop=top")],
    description:
      "A sculpted off-shoulder neckline and a column silhouette in heavy crepe. Minimal, dramatic and endlessly flattering.",
    fabric: "Heavy stretch crepe · fully lined",
    care: delicateCare,
    sizes: westernSizes,
    isNew: true,
  },
  {
    id: "w-04",
    slug: "sienna-satin-bomber-jacket",
    name: "Sienna Satin Bomber Jacket",
    section: "western",
    category: "jackets",
    price: 14500,
    colour: "Cognac",
    images: [img(P.bomber), detail(P.bomber), img(P.wrapMaxi)],
    description:
      "A lightweight bomber in lustrous cognac satin with ribbed trims and a two-way zip. Throw it over a slip dress or a tee and denim.",
    fabric: "Recycled satin shell · cupro lining",
    care: delicateCare,
    sizes: westernSizes,
  },
  {
    id: "w-05",
    slug: "fleur-embroidered-cotton-blouse",
    name: "Fleur Embroidered Cotton Blouse",
    section: "western",
    category: "tops-shirts",
    price: 6800,
    colour: "White",
    images: [img(P.embroideredTop), detail(P.embroideredTop), img(P.whiteTee)],
    description:
      "A cropped camp-collar shirt in organic cotton, scattered with hand-embroidered wildflowers. Wear it open over a slip or knotted at the waist.",
    fabric: "100% organic cotton voile",
    care: cottonCare,
    sizes: westernSizes,
    isNew: true,
  },
  {
    id: "w-06",
    slug: "marlowe-striped-poplin-shirt",
    name: "Marlowe Striped Poplin Shirt",
    section: "western",
    category: "tops-shirts",
    price: 5400,
    colour: "Ink Stripe",
    images: [img(P.stripedShirt), detail(P.stripedShirt), img(P.blackSkirt, "&crop=top")],
    description:
      "Our perfect shirt: a slightly relaxed fit in crisp striped poplin, with mother-of-pearl buttons and a curved hem that tucks neatly.",
    fabric: "100% cotton poplin",
    care: westernCare,
    sizes: westernSizes,
  },
  {
    id: "w-07",
    slug: "esme-ruffle-silk-blouse",
    name: "Esmé Ruffle Silk Blouse",
    section: "western",
    category: "tops-shirts",
    price: 7800,
    colour: "Blush Print",
    images: [img(P.blouseBlush), detail(P.blouseBlush), img(P.embroideredTop, "&crop=top")],
    description:
      "Romantic volume — a printed silk-crepe blouse with gathered balloon sleeves and a ruffled off-shoulder neckline.",
    fabric: "Silk crepe de chine",
    care: delicateCare,
    sizes: westernSizes,
  },
  {
    id: "w-08",
    slug: "solene-ruffle-co-ord-set",
    name: "Solène Ruffle Co-ord Set",
    section: "western",
    category: "co-ord-sets",
    price: 12800,
    colour: "Ivory",
    images: [img(P.ruffleSet), detail(P.ruffleSet), img(P.embroideredTop)],
    description:
      "A tiered off-shoulder top and matching ruffled shorts in breezy cotton broderie. Holiday-ready, and just as lovely worn as separates.",
    fabric: "Cotton broderie anglaise · cotton lining",
    care: cottonCare,
    sizes: westernSizes,
    isNew: true,
  },
  {
    id: "w-09",
    slug: "vera-striped-trouser-co-ord",
    name: "Vera Striped Trouser Co-ord",
    section: "western",
    category: "co-ord-sets",
    price: 16500,
    colour: "Black & Ivory Stripe",
    images: [img(P.stripedTrousers), detail(P.stripedTrousers), img(P.stripedShirt, "&crop=top")],
    description:
      "High-waisted wide-leg trousers and a cropped bustier in a bold monochrome stripe. Tailored, graphic and unforgettable.",
    fabric: "Cotton-linen suiting · lined bustier",
    care: delicateCare,
    sizes: westernSizes,
  },
  {
    id: "w-10",
    slug: "aria-pleated-midi-skirt",
    name: "Aria Pleated Midi Skirt",
    section: "western",
    category: "skirts",
    price: 8900,
    colour: "Champagne",
    images: [img(P.pleatedSkirt), detail(P.pleatedSkirt), img(P.blouseBlush, "&crop=top")],
    description:
      "Sunray pleats in a soft champagne satin that catch the light with every step. Elasticated waist, midi length.",
    fabric: "Satin-finish polyester · permanent pleats",
    care: delicateCare,
    sizes: westernSizes,
  },
  {
    id: "w-11",
    slug: "odette-a-line-wool-skirt",
    name: "Odette A-Line Wool Skirt",
    section: "western",
    category: "skirts",
    price: 9500,
    colour: "Black",
    images: [img(P.blackSkirt), detail(P.blackSkirt), img(P.wool)],
    description:
      "A neat A-line skirt in textured wool bouclé, cut to sit at the natural waist and finished with a concealed side zip.",
    fabric: "Wool-blend bouclé · fully lined",
    care: delicateCare,
    sizes: westernSizes,
  },
  {
    id: "w-12",
    slug: "noir-leather-biker-jacket",
    name: "Noir Leather Biker Jacket",
    section: "western",
    category: "jackets",
    price: 32000,
    colour: "Black",
    images: [img(P.leatherJacket), detail(P.leatherJacket), img(P.plaidBlazer)],
    description:
      "A timeless biker in buttery lambskin with an asymmetric zip, notch lapels and quilted lining. It will only get better with age.",
    fabric: "100% lambskin leather · viscose lining",
    care: ["Specialist leather clean only", "Hang on a broad hanger", "Keep away from direct heat"],
    sizes: westernSizes,
    isNew: true,
  },
];

// ───────────────────────────── HELPERS ─────────────────────────────

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductsBySection(section: Section) {
  return products.filter((p) => p.section === section);
}

export function getNewArrivals(limit = 8) {
  return products.filter((p) => p.isNew).slice(0, limit);
}

export function getCategoryName(section: Section, slug: string) {
  return categories[section].find((c) => c.slug === slug)?.name ?? slug;
}

export function getRelatedProducts(product: Product, limit = 4) {
  const sameCategory = products.filter(
    (p) => p.section === product.section && p.category === product.category && p.id !== product.id
  );
  const sameSection = products.filter(
    (p) => p.section === product.section && p.category !== product.category
  );
  return [...sameCategory, ...sameSection].slice(0, limit);
}
