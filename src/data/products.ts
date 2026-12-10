export type CategorySlug =
  | "interior-emulsions"
  | "exterior-emulsions"
  | "primers"
  | "waterproofing"
  | "enamels"
  | "wood-coatings"
  | "thinners";

export interface ProductCategory {
  slug: CategorySlug;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  surface: string;
  image: string;
  highlightMetric: string;
}

export interface Product {
  slug: string;
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  tagline: string;
  description: string;
  surfaceType: "Interior" | "Exterior" | "Interior & Exterior" | "Wood" | "Metal & Wood" | "Roof & Masonry";
  finish: string;
  coverageSqFtPerLitre: number; // average coverage per 1 coat
  recommendedCoats: number;
  dryTime: string;
  recoatWindow: string;
  dilution: string;
  packSizes: string[];
  vocLevel: string;
  warranty: string;
  featured?: boolean;
  image: string;
  benefits: string[];
  applicationSteps: string[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    slug: "interior-emulsions",
    name: "Interior Emulsions",
    shortName: "Interior",
    tagline: "Velvet matte & washable silk walls",
    description:
      "Low-odor, stain-resistant architectural emulsions engineered for calm bedrooms, high-traffic living rooms, and breathable indoor air.",
    surface: "Interior Plaster, Drywall & Ceilings",
    image: "/images/hero-interior.jpg",
    highlightMetric: "Ultra-Low VOC",
  },
  {
    slug: "exterior-emulsions",
    name: "Exterior Emulsions",
    shortName: "Exterior",
    tagline: "Monsoon-proof & UV fade-resistant",
    description:
      "High-build silicone-modified exterior coatings engineered to repel driving rain, dust pickup, and fungal algae across seasons.",
    surface: "Exterior Concrete, Stucco & Masonry",
    image: "/images/exterior-villa.jpg",
    highlightMetric: "Up to 10-Yr Shield",
  },
  {
    slug: "primers",
    name: "Primers",
    shortName: "Primers",
    tagline: "High-opacity grip & alkali block",
    description:
      "Deep-penetrating acrylic and solvent primers that seal porous masonry, prevent efflorescence, and maximize topcoat mileage.",
    surface: "New Plaster, Putty, Wood & Metal",
    image: "/images/amber-buckets.jpg",
    highlightMetric: "Alkali Resistant",
  },
  {
    slug: "waterproofing",
    name: "Waterproofing",
    shortName: "Waterproofing",
    tagline: "Elastomeric damp & terrace barriers",
    description:
      "Fiber-reinforced elastomeric membranes that bridge hairline cracks and halt damp seepage on roofs, parapets, and wet walls.",
    surface: "Terraces, Basements & Wet Walls",
    image: "/images/exterior-villa.jpg",
    highlightMetric: "300% Crack Bridging",
  },
  {
    slug: "enamels",
    name: "Enamels",
    shortName: "Enamels",
    tagline: "Tough satin & mirror-gloss metal protection",
    description:
      "Non-yellowing alkyd and self-priming epoxy enamels built for grilles, structural steel, gates, kitchen doors, and trims.",
    surface: "Mild Steel, Galvanized Iron & Seasoned Wood",
    image: "/images/amber-buckets.jpg",
    highlightMetric: "Anti-Rust Toughness",
  },
  {
    slug: "wood-coatings",
    name: "Wood Coatings",
    shortName: "Wood Coatings",
    tagline: "Italian-grade PU clarity & grain depth",
    description:
      "2-pack polyurethane and waterborne wood finishes that preserve natural grain warmth while guarding against spills and scratches.",
    surface: "Teak, Oak, Veneers & Interior Furniture",
    image: "/images/amber-buckets.jpg",
    highlightMetric: "Scratch & Spill Guard",
  },
  {
    slug: "thinners",
    name: "Thinners & Allied",
    shortName: "Thinners",
    tagline: "High-purity solvents & surface prep",
    description:
      "Balanced-evaporation NC, PU, and epoxy thinners calibrated for blush-free spraying, smooth brush leveling, and crisp gloss.",
    surface: "PU, NC & Enamel Coating Systems",
    image: "/images/amber-buckets.jpg",
    highlightMetric: "Zero Blush Clarity",
  },
];

export const PRODUCTS: Product[] = [
  {
    slug: "amber-luxe-silk-interior",
    name: "Amber Luxe Silk Interior Emulsion",
    category: "interior-emulsions",
    categoryLabel: "Interior Emulsions",
    tagline: "Teflon-shield washable soft sheen with calming low-VOC finish",
    description:
      "Our flagship interior emulsion combines high titanium-dioxide opacity with a hydrophobic stain-guard barrier so coffee, crayon, and kitchen smudges wipe clean without burnishing.",
    surfaceType: "Interior",
    finish: "Soft Silk Sheen",
    coverageSqFtPerLitre: 145,
    recommendedCoats: 2,
    dryTime: "30 mins touch dry",
    recoatWindow: "4 hours",
    dilution: "400 ml potable water per 1L",
    packSizes: ["1L", "4L", "10L", "20L"],
    vocLevel: "< 10 g/L (Ultra-Low VOC)",
    warranty: "7-Year Washability Assurance",
    featured: true,
    image: "/images/hero-interior.jpg",
    benefits: [
      "Teflon-inspired stain release lets household marks wipe off effortlessly",
      "Anti-bacterial silver-ion protection keeps bedrooms and nurseries hygienic",
      "Rich velvety light reflection hides minor plaster undulations",
      "Near-zero odor allows same-day room occupancy",
    ],
    applicationSteps: [
      "Sand existing surface with 180-grit emery paper and wipe dust clean.",
      "Apply 1 coat of Amber Grip Interior Primer (allow 4–6 hours drying).",
      "Skim with two thin coats of wall putty where leveling is needed, then re-prime.",
      "Apply 2 coats of Amber Luxe Silk at 4-hour intervals using roller or brush.",
    ],
  },
  {
    slug: "amber-velvet-matte-interior",
    name: "Amber Velvet Matte Interior",
    category: "interior-emulsions",
    categoryLabel: "Interior Emulsions",
    tagline: "Dead-flat architectural matte with deep mineral pigment richness",
    description:
      "Crafted for sunlit living spaces and galleries where glare-free colour saturation matters most. Minimizes surface imperfections on wide ceilings and tall walls.",
    surfaceType: "Interior",
    finish: "Architectural Dead Matte",
    coverageSqFtPerLitre: 135,
    recommendedCoats: 2,
    dryTime: "30 mins touch dry",
    recoatWindow: "4 hours",
    dilution: "450 ml potable water per 1L",
    packSizes: ["1L", "4L", "10L", "20L"],
    vocLevel: "< 12 g/L",
    warranty: "5-Year Colour Integrity",
    image: "/images/hero-interior.jpg",
    benefits: [
      "Zero glare finish ideal for large windows and grazing daylight",
      "Breathable microporous film prevents trapped interior humidity blisters",
      "Deep pigment loading delivers rich colour in 2 coats",
    ],
    applicationSteps: [
      "Ensure plaster moisture is below 12% before priming.",
      "Prime with Amber Grip Interior Primer and let dry overnight.",
      "Roll 2 uniform coats in cross-hatch strokes for a seamless flat finish.",
    ],
  },
  {
    slug: "amber-eco-pure-interior",
    name: "Amber EcoPure 3-in-1 Emulsion",
    category: "interior-emulsions",
    categoryLabel: "Interior Emulsions",
    tagline: "Dependable everyday interior emulsion with smooth matte coverage",
    description:
      "Balanced economy-plus acrylic emulsion offering smooth brushability, clean matte whiteness, and reliable coverage for apartments and commercial interiors.",
    surfaceType: "Interior",
    finish: "Smooth Matte",
    coverageSqFtPerLitre: 125,
    recommendedCoats: 2,
    dryTime: "35 mins touch dry",
    recoatWindow: "4–5 hours",
    dilution: "500 ml potable water per 1L",
    packSizes: ["1L", "4L", "10L", "20L"],
    vocLevel: "< 20 g/L",
    warranty: "3-Year Performance",
    image: "/images/amber-buckets.jpg",
    benefits: [
      "High spread rate lowers per-square-foot painting cost",
      "Bright whiteness enhances base shade vibrancy",
      "Zero added lead, mercury, or chromium compounds",
    ],
    applicationSteps: [
      "Remove loose chalking paint with wire brush and wash with clean water.",
      "Apply 1 coat of Amber Multi-Surface Primer.",
      "Finish with 2–3 coats of Amber EcoPure thinned 1:0.5 with water.",
    ],
  },
  {
    slug: "amber-weatherguard-max-exterior",
    name: "Amber WeatherGuard Max Exterior",
    category: "exterior-emulsions",
    categoryLabel: "Exterior Emulsions",
    tagline: "Silicone-fortified monsoon & UV armor for demanding facades",
    description:
      "Formulated specifically for heavy-rainfall coastal and tropical climates. Hydrophobic silicone chemistry sheds rainwater immediately while dirt-pickup resistance keeps whites crisp.",
    surfaceType: "Exterior",
    finish: "Low-Sheen Weather Armor",
    coverageSqFtPerLitre: 110,
    recommendedCoats: 2,
    dryTime: "40 mins touch dry",
    recoatWindow: "5–6 hours",
    dilution: "350–400 ml water per 1L",
    packSizes: ["1L", "4L", "10L", "20L"],
    vocLevel: "< 25 g/L",
    warranty: "10-Year Monsoon & Fade Warranty",
    featured: true,
    image: "/images/exterior-villa.jpg",
    benefits: [
      "Lotus-effect water beading blocks rainwater absorption into plaster",
      "Dual-action biocides inhibit green algae and black fungal streaks",
      "Elastomeric film bridges hairline thermal cracks up to 0.5 mm",
      "UV-locked inorganic pigments resist chalking under intense sun",
    ],
    applicationSteps: [
      "Pressure-wash exterior walls to strip dust, moss, and efflorescence.",
      "Treat fungal patches with bio-wash and allow 24 hours to dry.",
      "Apply 1 coat of Amber DampShield Exterior Primer.",
      "Apply 2 coats of Amber WeatherGuard Max with minimum 5 hours between coats.",
    ],
  },
  {
    slug: "amber-climate-pro-exterior",
    name: "Amber ClimatePro Exterior Emulsion",
    category: "exterior-emulsions",
    categoryLabel: "Exterior Emulsions",
    tagline: "All-season anti-algal exterior emulsion for residential villas",
    description:
      "Durable 100% pure acrylic exterior emulsion protecting compound walls, facades, and balconies from sun fade, dust adhesion, and seasonal rains.",
    surfaceType: "Exterior",
    finish: "Smooth Satin Matte",
    coverageSqFtPerLitre: 115,
    recommendedCoats: 2,
    dryTime: "40 mins touch dry",
    recoatWindow: "4–6 hours",
    dilution: "400 ml water per 1L",
    packSizes: ["1L", "4L", "10L", "20L"],
    vocLevel: "< 30 g/L",
    warranty: "6-Year Exterior Durability",
    image: "/images/exterior-villa.jpg",
    benefits: [
      "Strong anti-dust film keeps urban facades cleaner between washes",
      "Resists alkali attack on fresh cementitious plasters",
      "Available in 800+ UV-stable exterior shades",
    ],
    applicationSteps: [
      "Cure newly plastered walls for 28 days before priming.",
      "Seal surface with 1 coat of Amber DampShield Exterior Primer.",
      "Apply 2 coats of Amber ClimatePro evenly by brush or roller.",
    ],
  },
  {
    slug: "amber-grip-interior-primer",
    name: "Amber Grip Interior Acrylic Primer",
    category: "primers",
    categoryLabel: "Primers",
    tagline: "High-opacity white primer for superior topcoat adhesion",
    description:
      "Water-thinnable acrylic base coat engineered to lock down putty dust, equalize surface porosity, and boost the hiding power of premium interior emulsions.",
    surfaceType: "Interior",
    finish: "Chalk-Free Matte",
    coverageSqFtPerLitre: 150,
    recommendedCoats: 1,
    dryTime: "30 mins touch dry",
    recoatWindow: "4–6 hours",
    dilution: "500 ml water per 1L",
    packSizes: ["1L", "4L", "10L", "20L"],
    vocLevel: "< 15 g/L",
    warranty: "System Adhesion Certified",
    image: "/images/amber-buckets.jpg",
    benefits: [
      "Seals thirsty plaster & putty so expensive topcoats stretch further",
      "High whiteness base makes pastel and amber hues pop accurately",
      "Zero turpentine smell; soap-and-water tool cleanup",
    ],
    applicationSteps: [
      "Clean dust after sanding wall putty thoroughly.",
      "Thin 1L primer with 500 ml clean potable water.",
      "Apply 1 generous even coat and allow 6 hours before topcoating.",
    ],
  },
  {
    slug: "amber-dampshield-exterior-primer",
    name: "Amber DampShield Exterior Primer",
    category: "primers",
    categoryLabel: "Primers",
    tagline: "Deep-penetrating alkali & damp-lock primer for exterior masonry",
    description:
      "Micro-emulsion penetrating primer formulated to reinforce friable cement surfaces, block salt efflorescence, and establish a moisture barrier under exterior emulsions.",
    surfaceType: "Exterior",
    finish: "Penetrating Matte",
    coverageSqFtPerLitre: 120,
    recommendedCoats: 1,
    dryTime: "45 mins touch dry",
    recoatWindow: "6 hours",
    dilution: "400 ml water per 1L",
    packSizes: ["1L", "4L", "10L", "20L"],
    vocLevel: "< 20 g/L",
    warranty: "Efflorescence Lock",
    image: "/images/amber-buckets.jpg",
    benefits: [
      "Penetrates deep into cement pores to bind chalky mortar",
      "Blocks high pH alkalinity that bleaches topcoat pigments",
      "Boosts adhesion of WeatherGuard Max and ClimatePro systems",
    ],
    applicationSteps: [
      "Remove loose flakes and moss with stiff wire brushing and wash clean.",
      "Apply 1 undiluted coat on damp-prone parapets or 1:0.4 diluted coat on regular facades.",
      "Wait 6 hours before applying exterior finish coats.",
    ],
  },
  {
    slug: "amber-dampdefend-elastomeric",
    name: "Amber DampDefend 2K Roof & Wall Guard",
    category: "waterproofing",
    categoryLabel: "Waterproofing",
    tagline: "Fiber-reinforced elastomeric membrane with 300% elongation",
    description:
      "Heavy-duty waterproof coating reinforced with micro-polypropylene fibers to seal terraces, parapet joints, sunshades, and severe damp vertical walls.",
    surfaceType: "Roof & Masonry",
    finish: "Thick Flexible Membrane",
    coverageSqFtPerLitre: 45,
    recommendedCoats: 2,
    dryTime: "90 mins touch dry",
    recoatWindow: "6–8 hours",
    dilution: "1st coat 30% water; 2nd coat undiluted",
    packSizes: ["1L", "4L", "10L", "20L"],
    vocLevel: "< 15 g/L",
    warranty: "8-Year Waterproofing Assurance",
    featured: true,
    image: "/images/exterior-villa.jpg",
    benefits: [
      "Bridges active hairline cracks up to 2 mm with 300%+ elongation",
      "White solar-reflective variant lowers rooftop indoor temperatures by up to 5°C",
      "Resistant to standing ponding water on flat terraces",
    ],
    applicationSteps: [
      "Open V-grooves along major cracks and fill with Amber CrackSeal putty.",
      "Apply priming coat diluted 30% with water deep into masonry pores.",
      "Brush 2 perpendicular undiluted coats achieving 1 mm total dry film thickness.",
    ],
  },
  {
    slug: "amber-hydroseal-undercoat",
    name: "Amber HydroSeal Interior Damp Barrier",
    category: "waterproofing",
    categoryLabel: "Waterproofing",
    tagline: "Rising-damp sealer for bathrooms, kitchens, and lower walls",
    description:
      "Solvent-free reactive sealer engineered to halt capillary dampness, salt blistering, and peeling paint near wet areas and boundary walls.",
    surfaceType: "Interior & Exterior",
    finish: "Sealing Matte",
    coverageSqFtPerLitre: 65,
    recommendedCoats: 2,
    dryTime: "60 mins touch dry",
    recoatWindow: "6 hours",
    dilution: "Use undiluted for maximum hydro-block",
    packSizes: ["1L", "4L", "10L"],
    vocLevel: "< 10 g/L",
    warranty: "5-Year Damp Resistance",
    image: "/images/amber-buckets.jpg",
    benefits: [
      "Stops bubbling paint on shared bathroom walls and ground-floor skirting",
      "Can be topcoated directly with interior putty and luxury emulsions",
      "Resists up to 4 bar negative hydrostatic pressure",
    ],
    applicationSteps: [
      "Strip blistered paint and damp putty down to bare solid brick/plaster.",
      "Apply 2 liberal undiluted coats of Amber HydroSeal at 6-hour interval.",
      "Allow 24 hours cure before skimming putty and topcoating.",
    ],
  },
  {
    slug: "amber-epoxy-selfpriming-enamel",
    name: "Amber Epoxy Self-Priming Enamel",
    category: "enamels",
    categoryLabel: "Enamels",
    tagline: "Direct-to-metal anti-corrosion enamel with ceramic-like toughness",
    description:
      "High-build modified epoxy ester enamel combining rust-inhibiting zinc phosphate pigments and tough satin/gloss protection in one streamlined system.",
    surfaceType: "Metal & Wood",
    finish: "High-Gloss / Satin",
    coverageSqFtPerLitre: 130,
    recommendedCoats: 2,
    dryTime: "2 hours touch dry",
    recoatWindow: "8–10 hours",
    dilution: "10–15% Amber Enamel Thinner",
    packSizes: ["500ml", "1L", "4L", "20L"],
    vocLevel: "Low-Aromatic Solvent",
    warranty: "5-Year Corrosion Shield",
    image: "/images/amber-buckets.jpg",
    benefits: [
      "Built-in anti-corrosive pigments bond directly onto cleaned mild steel",
      "Resists scratches, mild chemicals, and frequent door-handle wear",
      "Non-sag formulation holds sharp edges on window grilles and gates",
    ],
    applicationSteps: [
      "Degrease metal surfaces and abrade loose rust with emery cloth.",
      "Apply 2 thin, even coats diluted 10% with Amber GP Thinner.",
      "Allow 8–10 hours between coats for complete hardness buildup.",
    ],
  },
  {
    slug: "amber-satin-glow-enamel",
    name: "Amber SatinGlow Enamel",
    category: "enamels",
    categoryLabel: "Enamels",
    tagline: "Low-odor architectural satin finish for wooden doors & trims",
    description:
      "Refined urethane-alkyd enamel giving interior doors, baseboards, and wrought-iron railings a subtle pearl sheen that resists yellowing.",
    surfaceType: "Metal & Wood",
    finish: "Architectural Satin",
    coverageSqFtPerLitre: 140,
    recommendedCoats: 2,
    dryTime: "90 mins touch dry",
    recoatWindow: "8 hours",
    dilution: "10% Mineral Turpentine / GP Thinner",
    packSizes: ["500ml", "1L", "4L"],
    vocLevel: "Low-Odor Refined Alkyd",
    warranty: "Non-Yellowing Satin Sheen",
    image: "/images/hero-interior.jpg",
    benefits: [
      "Urethane reinforcement gives superior scuff & fingerprint resistance",
      "Soft satin reflection hides minor brush marks cleanly",
      "Tintable in all signature Amber Neutrals and Slate tones",
    ],
    applicationSteps: [
      "Prime timber with Amber Wood Primer or steel with Red Oxide Metal Primer.",
      "Sand lightly with 320-grit paper and wipe with tack cloth.",
      "Brush or spray 2 smooth coats of Amber SatinGlow.",
    ],
  },
  {
    slug: "amber-xt-2k-pu-wood",
    name: "Amber XT 2-Pack PU Wood Finish",
    category: "wood-coatings",
    categoryLabel: "Wood Coatings",
    tagline: "Crystal-clear polyurethane system in Matte, Satin, or Mirror Gloss",
    description:
      "Two-component acrylic polyurethane coating delivering showroom clarity, UV non-yellowing performance, and resistance to hot mugs, water rings, and household oils.",
    surfaceType: "Wood",
    finish: "Dead Matte / Satin / High Gloss",
    coverageSqFtPerLitre: 100,
    recommendedCoats: 2,
    dryTime: "45 mins touch dry",
    recoatWindow: "4–6 hours",
    dilution: "4:1 Base-to-Hardener + 20% Amber PU Thinner",
    packSizes: ["1L Set", "4L Set", "20L Set"],
    vocLevel: "Aliphatic Non-Yellowing PU",
    warranty: "Crystal Clarity Protection",
    featured: true,
    image: "/images/amber-buckets.jpg",
    benefits: [
      "Aliphatic hardener prevents ambering on pale oak, ash, and maple",
      "Exceptional hardness guards dining tables, kitchen shutters, and main doors",
      "Smooth flow-out leaves a grain-hugging silky touch",
    ],
    applicationSteps: [
      "Sand bare timber progressively (150 → 220 → 320 grit) along the grain.",
      "Apply 2 coats of Amber XT PU Sealer with intermediate sanding.",
      "Mix Topcoat Base & Hardener 4:1, dilute 20% with Amber PU Thinner, and spray 2 coats.",
    ],
  },
  {
    slug: "amber-aqua-wood-shield",
    name: "Amber AquaWood Waterborne PU",
    category: "wood-coatings",
    categoryLabel: "Wood Coatings",
    tagline: "Odor-free water-based wood coating for indoor joinery & kids furniture",
    description:
      "Single-pack waterborne polyurethane bringing fast dry times, zero harsh solvent fumes, and enduring clear protection to indoor wardrobes and paneling.",
    surfaceType: "Wood",
    finish: "Natural Matte / Satin",
    coverageSqFtPerLitre: 120,
    recommendedCoats: 2,
    dryTime: "25 mins touch dry",
    recoatWindow: "2 hours",
    dilution: "Up to 10% potable water",
    packSizes: ["1L", "4L"],
    vocLevel: "< 35 g/L (Waterborne)",
    warranty: "Low-Odor Indoor Safe",
    image: "/images/hero-interior.jpg",
    benefits: [
      "Same-day 3-coat completion with 2-hour recoat intervals",
      "Safe for enclosed bedrooms and occupied home renovations",
      "Maintains raw timber tone without plastic-like yellowing",
    ],
    applicationSteps: [
      "Sand timber with 220-grit paper and vacuum dust completely.",
      "Apply 1st coat brushed along the grain; lightly de-nib with 320-grit after 2 hours.",
      "Apply 2nd and 3rd coats for silky indoor durability.",
    ],
  },
  {
    slug: "amber-pure-pu-nc-thinner",
    name: "Amber ProFlow PU & NC Thinners",
    category: "thinners",
    categoryLabel: "Thinners & Allied",
    tagline: "Moisture-free balanced-evaporation thinners for flawless spray atomization",
    description:
      "Lab-distilled PU and NC thinner blends engineered to prevent humidity blushing, orange-peel texture, and pinholes during spray and brush applications.",
    surfaceType: "Metal & Wood",
    finish: "Ultra-Clear Solvent",
    coverageSqFtPerLitre: 180,
    recommendedCoats: 1,
    dryTime: "Controlled evaporation curve",
    recoatWindow: "Per topcoat spec",
    dilution: "Add 15–25% by volume per product sheet",
    packSizes: ["500ml", "1L", "5L", "20L"],
    vocLevel: "Zero Moisture Content",
    warranty: "Blush-Free Atomization",
    image: "/images/amber-buckets.jpg",
    benefits: [
      "Prevents milky white blushing even in 80%+ coastal monsoon humidity",
      "Promotes mirror-smooth leveling on PU topcoats and lacquer sealers",
      "Zero water or recycled solvent impurities",
    ],
    applicationSteps: [
      "Always mix PU Base + Hardener first before measuring Amber ProFlow PU Thinner.",
      "Stir gently for 2 minutes and strain through 120-mesh filter before spraying.",
      "Reseal tin tightly immediately after pouring to preserve moisture-free purity.",
    ],
  },
];

export function getProductsByCategory(category?: string): Product[] {
  if (!category || category === "all") return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === category);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
