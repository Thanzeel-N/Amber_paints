// Amber Paints brochure, pages 3–10, supplemented by the FloorGuard leaflet and tin labels.
export const PRODUCT_CATEGORIES = [
  { slug: "interior-emulsions", name: "Interior Emulsions", highlightMetric: "Exotica",
    surface: "Interior walls", image: "/catalogue/regular.webp",
    tagline: "Premium and economical emulsions for living spaces" },
  { slug: "exterior-emulsions", name: "Exterior Emulsions", highlightMetric: "Exotica",
    surface: "Exterior walls", image: "/catalogue/classic.webp",
    tagline: "Washable acrylic finishes for tropical sun and rain" },
  { slug: "primers", name: "Cement Primers", highlightMetric: "Wall Smart & Fiesta",
    surface: "Cement, plaster and brick", image: "/catalogue/exterior-primer.webp",
    tagline: "Seal porous walls and prepare them for a finish coat" },
  { slug: "epoxy", name: "Epoxy Coatings", highlightMetric: "Duroxy",
    surface: "Metal and industrial surfaces", image: "/catalogue/duroxy.webp",
    tagline: "Single-pack primers and two-pack corrosion protection" },
  { slug: "enamels", name: "Enamels & Synthetic Coatings", highlightMetric: "Elite & Duralux",
    surface: "Wood, metal and industrial surfaces", image: "/catalogue/elite.webp",
    tagline: "Industrial enamels and solvent-based finishes for humid climates" },
  { slug: "tile-coatings", name: "Floor & Roof Coatings", highlightMetric: "Exotica & Duralux",
    surface: "Tiles, interlock blocks and cement", image: "/catalogue/tiles.webp",
    tagline: "Protect roof tiles, driveways, walkways and terraces" },
] as const;

export type CategorySlug = typeof PRODUCT_CATEGORIES[number]["slug"];
export const DIVISIONS = ["Exotica", "Wall Smart", "Fiesta", "Duroxy", "Elite", "Duralux"] as const;

interface Listing {
  slug: string;
  brochurePage: number;
  name: string;
  division: typeof DIVISIONS[number];
  category: CategorySlug;
  alsoIn?: CategorySlug;
  surfaceType: string;
  finish: string;
  image: string;
  tagline: string;
  description: string;
  benefits: string[];
  featured?: boolean;
  label?: "duroxy" | "duralux";
  applicationSteps?: string[];
}

const listings: Listing[] = [
  {
    brochurePage: 3,
    slug: "exotica-premium-interior", name: "Exotica Premium Interior Emulsion",
    division: "Exotica", category: "interior-emulsions", surfaceType: "Interior walls",
    finish: "Superior grade emulsion", image: "superior",
    tagline: "A washable finish for interior walls.",
    description: "The premium interior grade in the Exotica range offers a satin finish and machine tinting for custom wall colours.",
    benefits: ["Satin appearance", "Washable surface", "Machine tinting"],
  },
  {
    brochurePage: 5,
    slug: "exotica-regular", name: "Exotica Regular Emulsion", featured: true,
    division: "Exotica", category: "interior-emulsions", surfaceType: "Interior walls",
    finish: "Regular emulsion", image: "regular",
    tagline: "Quick-drying colour for everyday interiors.",
    description: "Regular is the economical alternative to Exotica Classic for indoor walls. It is easy to apply and can be tinted by machine.",
    benefits: ["Easy application", "Quick drying", "Machine tinting"],
  },
  {
    brochurePage: 3,
    slug: "exotica-exterior", name: "Exotica Exterior Emulsion", featured: true,
    division: "Exotica", category: "exterior-emulsions", surfaceType: "Exterior walls",
    finish: "Satin acrylic", image: "superior",
    tagline: "Weather protection for façades exposed to sun and driving rain.",
    description: "This 100% acrylic coating gives exterior walls a washable satin finish. It resists water and helps limit mould, algae and bacterial growth.",
    benefits: ["Water resistance", "Washable satin finish", "Machine tinting"],
  },
  {
    brochurePage: 4,
    slug: "exotica-classic", name: "Exotica Classic Emulsion",
    division: "Exotica", category: "exterior-emulsions", alsoIn: "interior-emulsions", surfaceType: "Exterior & Interior walls",
    finish: "Smooth acrylic", image: "classic",
    tagline: "A smooth, tough acrylic coating for walls.",
    description: "The Classic exterior grade combines washability and water resistance. The brochure also lists interior applications for this emulsion.",
    benefits: ["Smooth finish", "Water resistance", "Machine tinting"],
  },
  {
    brochurePage: 6,
    slug: "wall-smart-exterior", name: "Wall Smart Exterior Cement Primer", featured: true,
    division: "Wall Smart", category: "primers", surfaceType: "Exterior cement walls",
    finish: "Premium cement primer", image: "exterior-primer",
    tagline: "A flexible base for exterior finish coats.",
    description: "Polymers and pigments form a flexible film that fills pores and microcracks in exterior cement walls before painting.",
    benefits: ["Strong adhesion", "Stain resistance", "Seals surface pores"],
  },
  {
    brochurePage: 7,
    slug: "wall-smart-fiesta", name: "Wall Smart Fiesta Cement Primer",
    division: "Fiesta", category: "primers", surfaceType: "Interior & Exterior walls",
    finish: "Cement primer", image: "fiesta",
    tagline: "Prime new walls or seal previously painted surfaces.",
    description: "Fiesta prepares concrete, drywall, cement plaster and brickwork for painting. The exterior primer is also suited to repainting projects.",
    benefits: ["Suitable for brick and plaster", "Seals existing painted surfaces"],
  },
  {
    brochurePage: 7,
    slug: "wall-smart-int-ext", name: "Wall Smart Int–Ext Cement Primer",
    division: "Wall Smart", category: "primers", surfaceType: "Interior & Exterior cement",
    finish: "Economy cement primer", image: "int-ext",
    tagline: "An economical base for porous cement.",
    description: "This primer seals cement surfaces indoors and outdoors to reduce the amount of paint absorbed into the wall.",
    benefits: ["Reduces absorption", "Helps limit extra topcoats"],
  },
  {
    brochurePage: 8,
    slug: "duroxy-1k", name: "Duroxy 1K Epoxy Primer",
    division: "Duroxy", category: "epoxy", surfaceType: "Metal",
    finish: "Single-pack epoxy", image: "duroxy", label: "duroxy",
    tagline: "Single-component epoxy for a hard, adherent base.",
    description: "Duroxy 1K uses special resins to combine surface adhesion, hardness and colour clarity in a durable primer.",
    benefits: ["Single component", "Strong adhesion", "Hard film"],
    applicationSteps: ["Clean and dry the surface, removing rust, grease and dirt.", "Stir, strain and thin with epoxy or NC thinner as directed on the tin. Apply by brush or spray.", "Let the first coat dry hard before applying a second if needed."],
  },
  {
    brochurePage: 8,
    slug: "duroxy-2k", name: "Duroxy 2K Epoxy", featured: true,
    division: "Duroxy", category: "epoxy", surfaceType: "Metal",
    finish: "Zinc phosphate primer & high-gloss finish coat", image: "duroxy", label: "duroxy",
    tagline: "Two-part corrosion protection for metal.",
    description: "The Duroxy 2K system includes a zinc phosphate primer and a fast-drying finish coat for automotive, marine and industrial work. The two-part system also suits commercial and residential metalwork.",
    benefits: ["Corrosion resistance", "Resists chemicals and solvents", "Abrasion resistance"],
    applicationSteps: ["Clean and dry the metal. The tin lists epoxy and polyurethane primers for use before the finish coat.", "Check the tin for the mixing ratio. The 4 L label specifies three parts base to one part hardener by volume.", "Allow 10–15 minutes after mixing. Stir and strain before application and use within 4–5 hours.", "Let the first coat dry hard before recoating."],
  },
  {
    brochurePage: 9,
    slug: "elite-industrial-enamel", name: "Elite Industrial Enamel", featured: true,
    division: "Elite", category: "enamels", surfaceType: "Industrial surfaces",
    finish: "Textone & Hammer Tone", image: "elite",
    tagline: "Textured finishes for industrial surfaces.",
    description: "Elite comes in Textone and Hammer Tone finishes for industrial surfaces exposed to heavy use. The enamel resists moisture, chemicals and ultraviolet light.",
    benefits: ["Moisture resistance", "UV resistance", "Durable adhesion"],
  },
  {
    brochurePage: 9,
    slug: "duralux-synthetic", name: "Duralux Synthetic Coatings",
    division: "Duralux", category: "enamels", surfaceType: "Wood & Metal",
    finish: "Solvent-based enamel, primer & finish coat", image: "duralux", label: "duralux",
    tagline: "Wood and metal finishes for coastal conditions.",
    description: "The Duralux solvent-based range includes synthetic enamels, primers and finish coats formulated for humid and coastal locations.",
    benefits: ["Suitable for humid climates", "Brush or spray application"],
    applicationSteps: ["Remove rust, grease, dirt and loose paint. Let the surface dry thoroughly.", "Stir well and thin as directed before brushing or spraying.", "If a second coat is needed, let the first dry hard. Close the tin securely after use."],
  },
  {
    brochurePage: 10,
    slug: "exotica-floor-roof", name: "Exotica Floor & Roof Tile Coating",
    division: "Exotica", category: "tile-coatings", surfaceType: "Floor & Roof tiles",
    finish: "Water-based tile coating", image: "tiles",
    tagline: "Protection for tiles underfoot and overhead.",
    description: "This water-based coating enhances the appearance of floor and roof tiles while protecting them against foot traffic and weather exposure.",
    benefits: ["Water-based formulation", "Withstands foot traffic", "Weather resistance"],
  },
  {
    brochurePage: 10,
    slug: "duralux-floorguard", name: "Duralux FloorGuard Acrylic Interlock Coating", featured: true,
    division: "Duralux", category: "tile-coatings", surfaceType: "Floor tiles, interlock blocks & cement",
    finish: "Solvent-based acrylic", image: "floorguard",
    tagline: "A washable coating for driveways, walkways and terrace floors.",
    description: "FloorGuard adheres to interlock paving and cement surfaces. Its abrasion resistance helps protect residential and commercial paving against daily wear.",
    benefits: ["High adhesion", "Abrasion resistance", "Resists algae and fungal growth", "Washable surface"],
  },
];

export const PRODUCTS = listings.map((product) => ({
  ...product,
  image: `/catalogue/${product.image}.webp`,
  categoryLabel: PRODUCT_CATEGORIES.find((c) => c.slug === product.category)!.name,
}));

export type Product = typeof PRODUCTS[number];

export function inCategory(product: Product, category: CategorySlug) {
  return product.category === category || product.alsoIn === category;
}

export function getProductBySlug(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}
