/**
 * Catalogue data for Auréa Fine Jewellery.
 * Prices are USD numbers. Image files live in /public/images (sourced from
 * Unsplash — see public/images/CREDITS.md). Product names, prices and
 * descriptions are fictional demo content.
 */
import { asset } from '@/lib/base.js';

export const BRAND = {
  name: 'Auréa',
  tagline: 'Fine jewellery, made to be kept',
  email: 'care@aurea.example',
  phone: '+1 (212) 555-0148',
  address: '14 Marlow Street, New York, NY 10012',
  promoCode: 'AUREA10',
  freeShippingThreshold: 250,
};

export const CATEGORIES = [
  {
    id: 'rings',
    name: 'Rings',
    tagline: 'Solitaires, bands & signets',
    image: asset('/images/categories/rings.webp'),
    alt: 'Rose gold ring with a rectangular pink gemstone and diamond halo',
    count: 3,
  },
  {
    id: 'necklaces',
    name: 'Necklaces',
    tagline: 'Pendants, pearls & chains',
    image: asset('/images/categories/necklaces.webp'),
    alt: 'Model wearing a fine pearl necklace',
    count: 4,
  },
  {
    id: 'earrings',
    name: 'Earrings',
    tagline: 'Hoops, drops & studs',
    image: asset('/images/categories/earrings.webp'),
    alt: 'Model wearing gold hoop earrings',
    count: 4,
  },
  {
    id: 'bracelets',
    name: 'Bracelets',
    tagline: 'Cuffs, chains & pearls',
    image: asset('/images/categories/bracelets.webp'),
    alt: 'Model wearing a delicate gold bracelet',
    count: 3,
  },
];

const RING_SIZES = ['US 5', 'US 6', 'US 7', 'US 8', 'US 9'];
const NECKLACE_LENGTHS = ['16 in', '18 in', '20 in'];
const BRACELET_LENGTHS = ['16 cm', '18 cm'];
const EAR_FINISH = ['18k Yellow Gold', '18k Rose Gold'];

const CARE =
  'Store each piece in its pouch away from direct sunlight. Remove before swimming, showering or applying perfume. Clean gently with a soft, dry cloth.';

export const PRODUCTS = [
  {
    id: 'vera-solitaire-ring',
    slug: 'vera-solitaire-ring',
    name: 'Vera Solitaire Ring',
    category: 'rings',
    categoryLabel: 'Rings',
    price: 1480,
    compareAt: null,
    rating: 4.9,
    reviews: 86,
    badge: 'Bestseller',
    featured: true,
    collection: 'The Solitaire Edit',
    material: '18k recycled gold, 0.5ct lab-grown diamond',
    blurb: 'A single brilliant-cut diamond held high in a knife-edge gold band.',
    description:
      'Quietly confident and endlessly wearable. The Vera sets a hand-selected brilliant-cut diamond in four sculpted claws, raised just enough to catch the light from every angle. Finished by hand in our atelier and hallmarked for a lifetime of wear.',
    image: asset('/images/products/vera-solitaire-ring-1.webp'),
    gallery: [
      { src: asset('/images/products/vera-solitaire-ring-1.webp'), alt: 'Vera Solitaire Ring in 18k gold with a round brilliant diamond' },
      { src: asset('/images/products/vera-solitaire-ring-2.webp'), alt: 'Vera Solitaire Ring presented open in a navy jewellery box' },
    ],
    options: { label: 'Ring size', values: RING_SIZES },
    sku: 'AU-RG-001',
    stock: 12,
    specs: [
      ['Metal', '18k recycled yellow gold'],
      ['Stone', '0.5ct brilliant-cut lab-grown diamond, VS1'],
      ['Band', '1.8 mm knife-edge profile'],
      ['Finish', 'High polish'],
      ['Certification', 'IGI graded, certificate included'],
    ],
  },
  {
    id: 'rose-aurora-ring',
    slug: 'rose-aurora-ring',
    name: 'Rosé Aurora Ring',
    category: 'rings',
    categoryLabel: 'Rings',
    price: 1240,
    compareAt: 1420,
    rating: 4.8,
    reviews: 54,
    featured: true,
    collection: 'The Aurora Edit',
    material: '18k rose gold, morganite, pavé diamonds',
    blurb: 'A blush morganite framed by a halo of pavé-set diamonds.',
    description:
      'A celebration of soft colour. An emerald-cut morganite sits at the centre of a delicate halo of pavé diamonds, set on a gently tapering rose gold band. Made to order in your size and polished to a mirror finish.',
    image: asset('/images/products/rose-aurora-ring-1.webp'),
    gallery: [
      { src: asset('/images/products/rose-aurora-ring-1.webp'), alt: 'Rosé Aurora Ring with a rectangular pink morganite and diamond halo' },
      { src: asset('/images/products/rose-aurora-ring-2.webp'), alt: 'Slim warm gold band photographed on a blush background' },
    ],
    options: { label: 'Ring size', values: RING_SIZES },
    sku: 'AU-RG-002',
    stock: 8,
    specs: [
      ['Metal', '18k recycled rose gold'],
      ['Stone', '1.4ct emerald-cut morganite'],
      ['Halo', '0.22ct pavé-set lab-grown diamonds'],
      ['Band', '2 mm comfort-fit'],
      ['Finish', 'High polish'],
    ],
  },
  {
    id: 'celeste-trilogy-ring',
    slug: 'celeste-trilogy-ring',
    name: 'Celeste Trilogy Ring',
    category: 'rings',
    categoryLabel: 'Rings',
    price: 2180,
    compareAt: null,
    rating: 4.9,
    reviews: 41,
    badge: 'New',
    featured: true,
    collection: 'The Celeste Edit',
    material: '18k recycled gold, pavé diamonds',
    blurb: 'Three diamond-set bands stacked into one sculptural, luminous ring.',
    description:
      'Designed to mark past, present and future. The Celeste is a trio of slender pavé bands, each set with brilliant-cut diamonds and sculpted to nest together as one. Wear them stacked, or apart as a daily reminder.',
    image: asset('/images/products/celeste-trilogy-ring-1.webp'),
    gallery: [
      { src: asset('/images/products/celeste-trilogy-ring-1.webp'), alt: 'Celeste Trilogy Ring, three pavé diamond bands stacked on ivory silk' },
      { src: asset('/images/products/celeste-trilogy-ring-2.webp'), alt: 'Three-row diamond ring resting on white fabric' },
    ],
    options: { label: 'Ring size', values: RING_SIZES },
    sku: 'AU-RG-003',
    stock: 6,
    specs: [
      ['Metal', '18k recycled yellow gold'],
      ['Stones', '0.9ct total pavé-set lab-grown diamonds'],
      ['Width', '5.5 mm stacked, 1.8 mm each band'],
      ['Finish', 'High polish'],
      ['Presentation', 'Stacked set of three rings'],
    ],
  },
  {
    id: 'solaire-pendant-necklace',
    slug: 'solaire-pendant-necklace',
    name: 'Solaire Pendant Necklace',
    category: 'necklaces',
    categoryLabel: 'Necklaces',
    price: 780,
    compareAt: null,
    rating: 4.8,
    reviews: 72,
    badge: 'New',
    featured: true,
    collection: 'The Solaire Edit',
    material: '18k gold vermeil, freshwater pearl',
    blurb: 'A luminous freshwater pearl suspended on a whisper-fine gold chain.',
    description:
      'Hold the light a little longer. A single hand-selected freshwater pearl rests at the end of our signature fine cable chain, finished in rich 18k gold vermeil. Layer it with shorter chains or let it shine alone.',
    image: asset('/images/products/solaire-pendant-necklace-1.webp'),
    gallery: [
      { src: asset('/images/products/solaire-pendant-necklace-1.webp'), alt: 'Solaire pendant necklace with a pearl drop on a pale background' },
      { src: asset('/images/products/solaire-pendant-necklace-2.webp'), alt: 'Pendant necklace worn on a model against soft blue fabric' },
    ],
    options: { label: 'Chain length', values: NECKLACE_LENGTHS },
    sku: 'AU-NL-001',
    stock: 15,
    specs: [
      ['Metal', '18k gold vermeil on recycled sterling silver'],
      ['Stone', 'Hand-selected 8 mm freshwater pearl'],
      ['Chain', 'Fine cable chain, adjustable clasp'],
      ['Length', '16–18 in adjustable'],
      ['Finish', 'High polish'],
    ],
  },
  {
    id: 'perla-strand-necklace',
    slug: 'perla-strand-necklace',
    name: 'Perla Strand Necklace',
    category: 'necklaces',
    categoryLabel: 'Necklaces',
    price: 560,
    compareAt: 640,
    rating: 4.9,
    reviews: 118,
    badge: 'Bestseller',
    featured: true,
    collection: 'The Heirloom Edit',
    material: 'Hand-knotted freshwater pearls, 18k gold clasp',
    blurb: 'Hand-knotted freshwater pearls with a warm, mirror-bright lustre.',
    description:
      'A piece to be passed down. Each pearl is chosen by hand for its soft rose overtones and matched across the strand, then individually knotted on silk thread. Fastened with a solid 18k gold clasp.',
    image: asset('/images/products/perla-strand-necklace-1.webp'),
    gallery: [
      { src: asset('/images/products/perla-strand-necklace-1.webp'), alt: 'Perla Strand Necklace worn on a model in a white top' },
      { src: asset('/images/products/perla-strand-necklace-2.webp'), alt: 'Close view of hand-knotted freshwater pearls' },
      { src: asset('/images/products/perla-strand-necklace-3.webp'), alt: 'Perla pearl necklace presented in a dark jewellery box' },
    ],
    options: { label: 'Chain length', values: NECKLACE_LENGTHS },
    sku: 'AU-NL-002',
    stock: 9,
    specs: [
      ['Pearls', '5.5–6 mm freshwater pearls, hand-matched'],
      ['Clasp', 'Solid 18k gold, engraved logo'],
      ['Thread', 'Hand-knotted silk'],
      ['Length', '18 in'],
      ['Finish', 'Natural lustre, undyed'],
    ],
  },
  {
    id: 'gilded-chain-necklace',
    slug: 'gilded-chain-necklace',
    name: 'Gilded Curb Chain',
    category: 'necklaces',
    categoryLabel: 'Necklaces',
    price: 420,
    compareAt: null,
    rating: 4.7,
    reviews: 65,
    featured: false,
    collection: 'Everyday Gold',
    material: '18k gold vermeil',
    blurb: 'A substantial curb chain with a soft, liquid shine.',
    description:
      'The everyday necklace, elevated. Our Gilded curb chain is plated in thick 18k gold vermeil over recycled silver, with hand-polished links that lie flat and feel weighty without feeling heavy. Layer it, or let it hold its own.',
    image: asset('/images/products/gilded-chain-necklace-1.webp'),
    gallery: [
      { src: asset('/images/products/gilded-chain-necklace-1.webp'), alt: 'Gilded curb chain necklace arranged on a soft yellow background' },
      { src: asset('/images/products/gilded-chain-necklace-2.webp'), alt: 'Gold chain necklace laid out on a white surface' },
    ],
    options: { label: 'Chain length', values: NECKLACE_LENGTHS },
    sku: 'AU-NL-003',
    stock: 20,
    specs: [
      ['Metal', '18k gold vermeil on recycled sterling silver'],
      ['Width', '3 mm curb links'],
      ['Clasp', 'Lobster clasp'],
      ['Length', '18 in'],
      ['Finish', 'High polish'],
    ],
  },
  {
    id: 'rouge-eclat-necklace',
    slug: 'rouge-eclat-necklace',
    name: 'Rouge Éclat Necklace',
    category: 'necklaces',
    categoryLabel: 'Necklaces',
    price: 940,
    compareAt: 1080,
    rating: 4.8,
    reviews: 47,
    featured: false,
    collection: 'The Éclat Edit',
    material: '18k rose gold, brilliant-cut diamond',
    blurb: 'A single brilliant pendant on a delicate rose gold chain.',
    description:
      'Made for candlelit evenings. One round brilliant-cut diamond sits in a six-claw setting at the heart of a fine rose gold chain, catching the light with every movement. Equally at home with a silk slip or a white shirt.',
    image: asset('/images/products/rouge-eclat-necklace-1.webp'),
    gallery: [
      { src: asset('/images/products/rouge-eclat-necklace-1.webp'), alt: 'Rouge Éclat diamond pendant necklace against warm red fabric' },
      { src: asset('/images/products/rouge-eclat-necklace-2.webp'), alt: 'Gold pendant necklace displayed on a dark presentation box' },
    ],
    options: { label: 'Chain length', values: NECKLACE_LENGTHS },
    sku: 'AU-NL-004',
    stock: 7,
    specs: [
      ['Metal', '18k recycled rose gold'],
      ['Stone', '0.3ct brilliant-cut lab-grown diamond'],
      ['Setting', 'Six-claw pendant'],
      ['Length', '16–18 in adjustable'],
      ['Finish', 'High polish'],
    ],
  },
  {
    id: 'dune-huggie-hoops',
    slug: 'dune-huggie-hoops',
    name: 'Dune Huggie Hoops',
    category: 'earrings',
    categoryLabel: 'Earrings',
    price: 320,
    compareAt: null,
    rating: 4.8,
    reviews: 204,
    badge: 'Bestseller',
    featured: true,
    collection: 'Everyday Gold',
    material: '18k gold vermeil',
    blurb: 'Sculpted huggie hoops light enough to forget you are wearing them.',
    description:
      'The pair you will reach for every morning. Our best-selling Dune hoops are gently tapered for a sculptural profile that hugs the lobe, with a secure hinged snap closure and a feather-light feel.',
    image: asset('/images/products/dune-huggie-hoops-1.webp'),
    gallery: [
      { src: asset('/images/products/dune-huggie-hoops-1.webp'), alt: 'Pair of Dune huggie hoop earrings in gold on a white surface' },
      { src: asset('/images/products/dune-huggie-hoops-2.webp'), alt: 'Model wearing gold huggie hoop earrings' },
    ],
    options: { label: 'Finish', values: EAR_FINISH },
    sku: 'AU-ER-001',
    stock: 30,
    specs: [
      ['Metal', '18k gold vermeil on recycled sterling silver'],
      ['Size', '12 mm outer diameter, 2.5 mm thick'],
      ['Closure', 'Hinged snap'],
      ['Finish', 'High polish'],
      ['Weight', '1.1 g per earring'],
    ],
  },
  {
    id: 'calliope-drop-earrings',
    slug: 'calliope-drop-earrings',
    name: 'Calliope Drop Earrings',
    category: 'earrings',
    categoryLabel: 'Earrings',
    price: 460,
    compareAt: 520,
    rating: 4.7,
    reviews: 58,
    featured: false,
    collection: 'The Muse Edit',
    material: '18k recycled gold',
    blurb: 'Fluid, sculpted drops that move like molten gold.',
    description:
      'Inspired by the curves of a calla lily, each Calliope drop is hand-formed from recycled 18k gold and polished to a soft, liquid sheen. They catch the light from every angle and feel remarkably light on the ear.',
    image: asset('/images/products/calliope-drop-earrings-1.webp'),
    gallery: [
      { src: asset('/images/products/calliope-drop-earrings-1.webp'), alt: 'Pair of Calliope sculpted gold drop earrings on a pale surface' },
      { src: asset('/images/products/calliope-drop-earrings-2.webp'), alt: 'Calliope drop earring worn on a model' },
    ],
    options: { label: 'Finish', values: EAR_FINISH },
    sku: 'AU-ER-002',
    stock: 14,
    specs: [
      ['Metal', '18k recycled yellow gold'],
      ['Length', '18 mm drop'],
      ['Closure', 'Post and butterfly'],
      ['Finish', 'Soft high polish'],
      ['Weight', '1.6 g per earring'],
    ],
  },
  {
    id: 'fleur-blossom-studs',
    slug: 'fleur-blossom-studs',
    name: 'Fleur Blossom Studs',
    category: 'earrings',
    categoryLabel: 'Earrings',
    price: 380,
    compareAt: null,
    rating: 4.8,
    reviews: 91,
    featured: true,
    collection: 'The Muse Edit',
    material: '18k recycled gold',
    blurb: 'Hand-carved blossoms in warm gold — a quiet daily indulgence.',
    description:
      'A small sculpture for the lobe. Each Fleur stud is carved with layered petals that bloom around a polished centre, then finished in warm 18k gold. Subtle enough for day, polished enough for evening.',
    image: asset('/images/products/fleur-blossom-studs-1.webp'),
    gallery: [
      { src: asset('/images/products/fleur-blossom-studs-1.webp'), alt: 'Pair of Fleur blossom gold stud earrings on white cloth' },
      { src: asset('/images/products/fleur-blossom-studs-2.webp'), alt: 'Model wearing delicate gold stud earrings' },
    ],
    options: { label: 'Finish', values: EAR_FINISH },
    sku: 'AU-ER-003',
    stock: 22,
    specs: [
      ['Metal', '18k recycled yellow gold'],
      ['Size', '9 mm blossom diameter'],
      ['Closure', 'Post and butterfly'],
      ['Finish', 'Hand-carved, high polish'],
      ['Weight', '1.3 g per earring'],
    ],
  },
  {
    id: 'jade-orchid-drops',
    slug: 'jade-orchid-drops',
    name: 'Jade Orchid Drops',
    category: 'earrings',
    categoryLabel: 'Earrings',
    price: 980,
    compareAt: null,
    rating: 4.9,
    reviews: 33,
    badge: 'Limited',
    featured: false,
    collection: 'The Jardin Edit',
    material: '18k recycled gold, emerald, tsavorite',
    blurb: 'Emerald and tsavorite drops set in hand-finished gold.',
    description:
      'A limited edition of 50 pairs. Deep green emeralds and bright tsavorites are pavé-set into sculpted gold drops, evoking a garden after rain. Each pair is numbered on the reverse and arrives in our keepsake presentation box.',
    image: asset('/images/products/jade-orchid-drops-1.webp'),
    gallery: [
      { src: asset('/images/products/jade-orchid-drops-1.webp'), alt: 'Jade Orchid drop earrings with green gemstones next to orchid blooms' },
      { src: asset('/images/products/jade-orchid-drops-2.webp'), alt: 'Pair of emerald drop earrings resting on a garden stone' },
    ],
    options: { label: 'Finish', values: EAR_FINISH },
    sku: 'AU-ER-004',
    stock: 4,
    specs: [
      ['Metal', '18k recycled yellow gold'],
      ['Stones', '0.6ct emeralds, 0.3ct tsavorites'],
      ['Length', '22 mm drop'],
      ['Closure', 'Post and butterfly'],
      ['Edition', 'Numbered, limited to 50 pairs'],
    ],
  },
  {
    id: 'ariadne-pearl-bracelet',
    slug: 'ariadne-pearl-bracelet',
    name: 'Ariadne Pearl Bracelet',
    category: 'bracelets',
    categoryLabel: 'Bracelets',
    price: 540,
    compareAt: null,
    rating: 4.8,
    reviews: 44,
    featured: true,
    collection: 'The Heirloom Edit',
    material: 'Freshwater pearls, 18k gold',
    blurb: 'Lustrous freshwater pearls threaded on a delicate gold chain.',
    description:
      'Soft pearls meet warm gold in a bracelet that feels like a secret. Ariadne pairs hand-selected freshwater pearls with fine gold links and an adjustable clasp, so it sits just where you want it.',
    image: asset('/images/products/ariadne-pearl-bracelet-1.webp'),
    gallery: [
      { src: asset('/images/products/ariadne-pearl-bracelet-1.webp'), alt: 'Ariadne pearl bracelet draped over a scallop shell' },
      { src: asset('/images/products/ariadne-pearl-bracelet-2.webp'), alt: 'Delicate pearl and gold bracelets styled on smooth river stones' },
    ],
    options: { label: 'Length', values: BRACELET_LENGTHS },
    sku: 'AU-BR-001',
    stock: 13,
    specs: [
      ['Pearls', '5 mm freshwater pearls, undyed'],
      ['Metal', '18k gold vermeil chain and clasp'],
      ['Length', '16–18 cm adjustable'],
      ['Closure', 'Lobster clasp'],
      ['Finish', 'High polish'],
    ],
  },
  {
    id: 'isla-cuff-bracelet',
    slug: 'isla-cuff-bracelet',
    name: 'Isla Leaf Cuff',
    category: 'bracelets',
    categoryLabel: 'Bracelets',
    price: 680,
    compareAt: 780,
    rating: 4.7,
    reviews: 39,
    featured: false,
    collection: 'The Jardin Edit',
    material: '18k gold vermeil',
    blurb: 'A feather-light cuff sculpted from a single gilded leaf.',
    description:
      'Moulded from a single leaf and gilded in 18k gold vermeil, the Isla cuff wraps the wrist with an open, adjustable silhouette. Wear it alone as a quiet statement, or stack it with the Mirabel chain.',
    image: asset('/images/products/isla-cuff-bracelet-1.webp'),
    gallery: [
      { src: asset('/images/products/isla-cuff-bracelet-1.webp'), alt: 'Isla leaf cuff bracelet in gold on a dark ground' },
      { src: asset('/images/products/isla-cuff-bracelet-2.webp'), alt: 'Slim gold bracelet worn on a model’s wrist' },
    ],
    options: { label: 'Length', values: BRACELET_LENGTHS },
    sku: 'AU-BR-002',
    stock: 10,
    specs: [
      ['Metal', '18k gold vermeil on recycled sterling silver'],
      ['Width', '9 mm leaf motif'],
      ['Fit', 'Open cuff, gently adjustable'],
      ['Length', '17 cm'],
      ['Finish', 'Brushed and polished'],
    ],
  },
  {
    id: 'mirabel-chain-bracelet',
    slug: 'mirabel-chain-bracelet',
    name: 'Mirabel Chain Bracelet',
    category: 'bracelets',
    categoryLabel: 'Bracelets',
    price: 390,
    compareAt: null,
    rating: 4.8,
    reviews: 76,
    badge: 'New',
    featured: false,
    collection: 'Everyday Gold',
    material: '18k recycled gold',
    blurb: 'A fine cable chain with a single charm that catches the light.',
    description:
      'Made for stacking and made for every day. The Mirabel is a fine 18k gold cable chain finished with a single polished drop charm and an adjustable extender, so it layers effortlessly with your watch and cuffs.',
    image: asset('/images/products/mirabel-chain-bracelet-1.webp'),
    gallery: [
      { src: asset('/images/products/mirabel-chain-bracelet-1.webp'), alt: 'Mirabel gold chain bracelet worn on a model’s wrist' },
      { src: asset('/images/products/mirabel-chain-bracelet-2.webp'), alt: 'Fine gold chain bracelet with a drop charm on a model’s wrist' },
    ],
    options: { label: 'Length', values: BRACELET_LENGTHS },
    sku: 'AU-BR-003',
    stock: 18,
    specs: [
      ['Metal', '18k recycled yellow gold'],
      ['Chain', '1.2 mm fine cable chain'],
      ['Charm', '4 mm polished drop'],
      ['Length', '16 cm + 2 cm extender'],
      ['Finish', 'High polish'],
    ],
  },
];

/** Find a product by id or slug. */
export function getProduct(idOrSlug) {
  return (
    PRODUCTS.find((product) => product.id === idOrSlug || product.slug === idOrSlug) ?? null
  );
}

export function getCategory(id) {
  return CATEGORIES.find((category) => category.id === id) ?? null;
}

export function getProductsByCategory(categoryId) {
  return PRODUCTS.filter((product) => product.category === categoryId);
}

/** Up to `limit` other products, preferring the same category. */
export function getRelatedProducts(product, limit = 4) {
  if (!product) return [];
  const same = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id);
  const others = PRODUCTS.filter((p) => p.category !== product.category && p.id !== product.id);
  return [...same, ...others].slice(0, limit);
}

export const TESTIMONIALS = [
  {
    quote:
      'The Vera solitaire is even more luminous in person. The setting is low enough to wear every day, and I have not taken it off since.',
    name: 'Ananya Mehta',
    meta: 'Verified buyer · Mumbai',
    rating: 5,
    product: 'Vera Solitaire Ring',
  },
  {
    quote:
      'My Perla necklace arrived in the loveliest box with a handwritten note. The pearls are beautifully matched — it already feels like an heirloom.',
    name: 'Claire Dubois',
    meta: 'Verified buyer · Lyon',
    rating: 5,
    product: 'Perla Strand Necklace',
  },
  {
    quote:
      'I ordered the Dune hoops for my sister’s birthday and ended up ordering a pair for myself. Lightweight, elegant and perfect for every day.',
    name: 'Zara Khan',
    meta: 'Verified buyer · London',
    rating: 5,
    product: 'Dune Huggie Hoops',
  },
];

export const FAQS = [
  {
    q: 'How do I find my ring size?',
    a: 'Every ring page lists US sizes 5–9. If you are between sizes, we recommend sizing up. Complimentary resizing is available within 60 days of delivery — just contact our care team.',
  },
  {
    q: 'Is your gold recycled?',
    a: 'Yes. All of our solid gold and gold vermeil pieces are crafted from 100% recycled gold, refined in small batches and hallmarked for authenticity.',
  },
  {
    q: 'How long does delivery take?',
    a: 'In-stock pieces leave our atelier within 1–2 business days. Standard delivery takes 3–5 business days, and express delivery arrives in 1–2. Orders over $250 ship free.',
  },
  {
    q: 'Can I return or exchange a piece?',
    a: 'We accept returns and exchanges within 30 days of delivery, provided the piece is unworn and in its original packaging. Made-to-order rings can be exchanged for another size.',
  },
  {
    q: 'Do you offer gift wrapping?',
    a: 'Every order arrives in our signature keepsake box with a cotton pouch and care card. Add a handwritten note at checkout and we will include it free of charge.',
  },
];

export const SHIPPING_SUMMARY = [
  { icon: 'truck', label: 'Complimentary shipping over $250' },
  { icon: 'returns', label: '30-day returns & exchanges' },
  { icon: 'shield', label: 'Two-year craftsmanship warranty' },
];
