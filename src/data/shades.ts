export type ColorFamily =
  | "Amber & Ochre"
  | "Warm Neutrals"
  | "Terracotta & Clay"
  | "Botanical Greens"
  | "Coastal Blues"
  | "Charcoal & Slate";

export interface ColorShade {
  code: string;
  name: string;
  hex: string;
  family: ColorFamily;
  lrv?: number; // Light Reflectance Value (0-100)
  recommendedUse: "Interior" | "Exterior" | "Interior & Exterior";
  mood: string;
  trimPairing?: { name: string; code: string; hex: string };
  brochure?: boolean;
  trending?: boolean;
}

export const COLOR_FAMILIES: ColorFamily[] = [
  "Amber & Ochre",
  "Warm Neutrals",
  "Terracotta & Clay",
  "Botanical Greens",
  "Coastal Blues",
  "Charcoal & Slate",
];

export const COLOR_SHADES: ColorShade[] = [
  // Digital samples from the cover and pages 2, 4 and 5 of the Amber brochure.
  {
    code: "cover-red", name: "Cabin Red", hex: "#99252A", family: "Terracotta & Clay",
    recommendedUse: "Exterior", brochure: true, mood: "The red timber façade on the brochure cover.",
  },
  {
    code: "cover-blue", name: "Harbour Blue", hex: "#0B75A5", family: "Coastal Blues",
    recommendedUse: "Exterior", brochure: true, mood: "The blue waterfront cabin on the brochure cover.",
  },
  {
    code: "cover-yellow", name: "Sunshine Yellow", hex: "#F2C238", family: "Amber & Ochre",
    recommendedUse: "Exterior", brochure: true, mood: "The yellow cabin on the brochure cover.",
  },
  {
    code: "classic-pink", name: "Classic Rose", hex: "#D46FB5", family: "Terracotta & Clay",
    recommendedUse: "Interior", brochure: true, mood: "The pink wall in the Exotica Classic living room.",
  },
  {
    code: "regular-gold", name: "Golden Ochre", hex: "#E6B75F", family: "Amber & Ochre",
    recommendedUse: "Interior", brochure: true, mood: "The warm gold of the Exotica Regular reading corner.",
  },
  {
    code: "roller-green", name: "Leaf Green", hex: "#489547", family: "Botanical Greens",
    recommendedUse: "Interior & Exterior", brochure: true, mood: "Green from the roller on the company overview page.",
  },
  // Amber & Ochre
  {
    code: "AMB-101",
    name: "Sunlit Resin",
    hex: "#D97706",
    family: "Amber & Ochre",
    lrv: 34,
    recommendedUse: "Interior",
    mood: "Signature warm golden accent for dining nooks and focal walls.",
    trimPairing: { name: "Limestone Silk", code: "AMB-201", hex: "#F5EFE8" },
    trending: true,
  },
  {
    code: "AMB-104",
    name: "Honeyed Ochre",
    hex: "#CA8A35",
    family: "Amber & Ochre",
    lrv: 42,
    recommendedUse: "Interior & Exterior",
    mood: "Earthy saffron warmth softened for sunlit corridors and verandas.",
    trimPairing: { name: "Chalk Linen", code: "AMB-202", hex: "#FAF6F0" },
    trending: true,
  },
  {
    code: "AMB-108",
    name: "Marigold Sandstone",
    hex: "#E5B469",
    family: "Amber & Ochre",
    lrv: 58,
    recommendedUse: "Interior",
    mood: "Gentle golden sand that brightens north-facing living rooms.",
    trimPairing: { name: "Pure Plaster", code: "AMB-203", hex: "#FFFFFF" },
  },
  {
    code: "AMB-112",
    name: "Spiced Brass",
    hex: "#9A5B1A",
    family: "Amber & Ochre",
    lrv: 21,
    recommendedUse: "Interior & Exterior",
    mood: "Grounded bronze-amber tailored for dramatic study alcoves and louvers.",
    trimPairing: { name: "Warm Alabaster", code: "AMB-204", hex: "#F2EAE1" },
  },

  // Warm Neutrals
  {
    code: "AMB-201",
    name: "Limestone Silk",
    hex: "#F5EFE8",
    family: "Warm Neutrals",
    lrv: 84,
    recommendedUse: "Interior & Exterior",
    mood: "Our bestselling warm gallery white with zero sterile blue cast.",
    trimPairing: { name: "Pure Plaster", code: "AMB-203", hex: "#FFFFFF" },
    trending: true,
  },
  {
    code: "AMB-204",
    name: "Warm Alabaster",
    hex: "#E8DDD1",
    family: "Warm Neutrals",
    lrv: 72,
    recommendedUse: "Interior & Exterior",
    mood: "Plaster-inspired creamy taupe suited to open-plan villas.",
    trimPairing: { name: "Deep Slate", code: "AMB-602", hex: "#334155" },
  },
  {
    code: "AMB-209",
    name: "Travertine Mist",
    hex: "#D4C6B8",
    family: "Warm Neutrals",
    lrv: 59,
    recommendedUse: "Exterior",
    mood: "Dust-forgiving exterior stone tone that stays clean across monsoons.",
    trimPairing: { name: "Limestone Silk", code: "AMB-201", hex: "#F5EFE8" },
  },
  {
    code: "AMB-214",
    name: "Kanjikode Clay",
    hex: "#B8A492",
    family: "Warm Neutrals",
    lrv: 43,
    recommendedUse: "Interior & Exterior",
    mood: "Balanced warm greige bridging wood cabinetry and concrete floors.",
    trimPairing: { name: "Chalk Linen", code: "AMB-202", hex: "#FAF6F0" },
  },

  // Terracotta & Clay
  {
    code: "AMB-301",
    name: "Terracotta Hearth",
    hex: "#B85D3B",
    family: "Terracotta & Clay",
    lrv: 25,
    recommendedUse: "Interior & Exterior",
    mood: "Kiln-fired brick clay ideal for courtyard arches and feature walls.",
    trimPairing: { name: "Warm Alabaster", code: "AMB-204", hex: "#E8DDD1" },
    trending: true,
  },
  {
    code: "AMB-305",
    name: "Sienna Plaster",
    hex: "#C97A57",
    family: "Terracotta & Clay",
    lrv: 36,
    recommendedUse: "Interior",
    mood: "Soft sunbaked peach-clay that pairs warmly with teak furniture.",
    trimPairing: { name: "Limestone Silk", code: "AMB-201", hex: "#F5EFE8" },
  },
  {
    code: "AMB-309",
    name: "Cinnamon Dusk",
    hex: "#8F4A36",
    family: "Terracotta & Clay",
    lrv: 17,
    recommendedUse: "Interior & Exterior",
    mood: "Velvety deep rust for cozy libraries and boutique hospitality.",
    trimPairing: { name: "Travertine Mist", code: "AMB-209", hex: "#D4C6B8" },
  },
  {
    code: "AMB-312",
    name: "Blush Laterite",
    hex: "#DFAA95",
    family: "Terracotta & Clay",
    lrv: 53,
    recommendedUse: "Interior",
    mood: "Restful warm clay pastel designed for tranquil bedrooms.",
    trimPairing: { name: "Limestone Silk", code: "AMB-201", hex: "#F5EFE8" },
  },

  // Botanical Greens
  {
    code: "AMB-401",
    name: "Monsoon Sage",
    hex: "#7D9178",
    family: "Botanical Greens",
    lrv: 35,
    recommendedUse: "Interior & Exterior",
    mood: "Muted eucalyptus green bringing garden calm inside.",
    trimPairing: { name: "Limestone Silk", code: "AMB-201", hex: "#F5EFE8" },
    trending: true,
  },
  {
    code: "AMB-405",
    name: "Cardamom Leaf",
    hex: "#4C644E",
    family: "Botanical Greens",
    lrv: 18,
    recommendedUse: "Interior & Exterior",
    mood: "Deep forest botanical shade stunning on kitchen cabinetry & shutters.",
    trimPairing: { name: "Warm Alabaster", code: "AMB-204", hex: "#E8DDD1" },
  },
  {
    code: "AMB-409",
    name: "Celadon Mint",
    hex: "#BAC9B8",
    family: "Botanical Greens",
    lrv: 61,
    recommendedUse: "Interior",
    mood: "Breezy sunlit green that keeps humid rooms feeling crisp and airy.",
    trimPairing: { name: "Pure Plaster", code: "AMB-203", hex: "#FFFFFF" },
  },
  {
    code: "AMB-414",
    name: "Olive Grove",
    hex: "#6B6F4B",
    family: "Botanical Greens",
    lrv: 24,
    recommendedUse: "Interior & Exterior",
    mood: "Earthy Mediterranean olive-moss suited to stone & timber facades.",
    trimPairing: { name: "Limestone Silk", code: "AMB-201", hex: "#F5EFE8" },
  },

  // Coastal Blues
  {
    code: "AMB-501",
    name: "Arabian Horizon",
    hex: "#58788E",
    family: "Coastal Blues",
    lrv: 28,
    recommendedUse: "Interior & Exterior",
    mood: "Grounded slate-indigo that stays serene under bright tropical glare.",
    trimPairing: { name: "Limestone Silk", code: "AMB-201", hex: "#F5EFE8" },
    trending: true,
  },
  {
    code: "AMB-505",
    name: "Harbour Mist",
    hex: "#9EB6C4",
    family: "Coastal Blues",
    lrv: 53,
    recommendedUse: "Interior",
    mood: "Soft coastal sky blue crafted for airy bedrooms and home offices.",
    trimPairing: { name: "Pure Plaster", code: "AMB-203", hex: "#FFFFFF" },
  },
  {
    code: "AMB-509",
    name: "Deep Monsoon Ink",
    hex: "#2B4257",
    family: "Coastal Blues",
    lrv: 11,
    recommendedUse: "Interior & Exterior",
    mood: "Architectural navy built for accent walls, main doors, and metal trims.",
    trimPairing: { name: "Warm Alabaster", code: "AMB-204", hex: "#E8DDD1" },
  },
  {
    code: "AMB-512",
    name: "Sea Glass",
    hex: "#C5D8D9",
    family: "Coastal Blues",
    lrv: 70,
    recommendedUse: "Interior",
    mood: "Cool mineral aqua-grey tailored for bathrooms and sunrooms.",
    trimPairing: { name: "Limestone Silk", code: "AMB-201", hex: "#F5EFE8" },
  },

  // Charcoal & Slate
  {
    code: "AMB-601",
    name: "Basalt Charcoal",
    hex: "#2E3238",
    family: "Charcoal & Slate",
    lrv: 9,
    recommendedUse: "Interior & Exterior",
    mood: "Crushed volcanic slate for modern villa pillars, gates, and pergolas.",
    trimPairing: { name: "Limestone Silk", code: "AMB-201", hex: "#F5EFE8" },
  },
  {
    code: "AMB-602",
    name: "Deep Slate",
    hex: "#475569",
    family: "Charcoal & Slate",
    lrv: 19,
    recommendedUse: "Interior & Exterior",
    mood: "Architectural blue-grey trim accent balancing warm plaster walls.",
    trimPairing: { name: "Chalk Linen", code: "AMB-202", hex: "#FAF6F0" },
  },
  {
    code: "AMB-606",
    name: "Pebble Drift",
    hex: "#8F9499",
    family: "Charcoal & Slate",
    lrv: 40,
    recommendedUse: "Exterior",
    mood: "Clean medium cement grey ideal for compound walls and fascia beams.",
    trimPairing: { name: "Pure Plaster", code: "AMB-203", hex: "#FFFFFF" },
  },
  {
    code: "AMB-610",
    name: "Graphite Umber",
    hex: "#4A433E",
    family: "Charcoal & Slate",
    lrv: 14,
    recommendedUse: "Interior & Exterior",
    mood: "Warm espresso-charcoal that softens dark exteriors beside greenery.",
    trimPairing: { name: "Warm Alabaster", code: "AMB-204", hex: "#E8DDD1" },
  },
];
