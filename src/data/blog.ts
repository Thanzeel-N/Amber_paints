export interface BlogPost {
  slug: string;
  title: string;
  category: "Colour Trends" | "Monsoon Care" | "Application Guides" | "Wood & Metal";
  publishedAt: string;
  readTime: string;
  author: string;
  excerpt: string;
  image: string;
  relatedProductSlug: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "warm-amber-neutrals-modern-interiors",
    title: "Why Warm Amber & Limestone Neutrals Are Replacing Stark White Walls",
    category: "Colour Trends",
    publishedAt: "November 2026",
    readTime: "4 min read",
    author: "Meera Nair, Lead Colour Consultant",
    excerpt:
      "How layered warm off-whites, honeyed ochres, and clay undertones create calmer daylight rooms that flatter natural timber and stone.",
    image: "/images/hero-interior.webp",
    relatedProductSlug: "exotica-premium-interior",
    sections: [
      {
        heading: "Moving beyond cool gallery white",
        paragraphs: [
          "For years, bright cool-white walls dominated apartment renovations, often leaving rooms feeling flat at dusk or overly clinical under LED lighting. Today's homeowners are shifting toward warm mineral neutrals with subtle yellow-red undertones that glow softly throughout the day.",
        ],
      },
      {
        heading: "The 60-30-10 Amber palette formula",
        paragraphs: [
          "Pair 60% Limestone Silk (AMB-201) on primary walls with 30% warm oak or teak millwork, and anchor 10% of the room with a focal alcove in Sunlit Resin (AMB-101) or Terracotta Hearth (AMB-301). Using a matte or soft silk sheen keeps light reflection gentle rather than glossy.",
        ],
      },
    ],
  },
  {
    slug: "monsoon-proofing-exterior-walls",
    title: "Monsoon-Proofing Your Home Exterior: Primer, Crack Seal & Topcoat Checklist",
    category: "Monsoon Care",
    publishedAt: "October 2026",
    readTime: "5 min read",
    author: "Arjun Menon, Technical Coatings Engineer",
    excerpt:
      "Prevent algae streaks, parapet seepage, and flaking paint before heavy rains arrive with a proven three-step masonry coating system.",
    image: "/images/exterior-villa.webp",
    relatedProductSlug: "exotica-exterior",
    sections: [
      {
        heading: "Never skip pressure-washing & crack bridging",
        paragraphs: [
          "Over 70% of premature exterior paint failures begin with residual algae spores or hairline thermal cracks on sun-baked parapets. High-pressure washing followed by elastomeric crack-filling stops rainwater from creeping behind your topcoat film.",
        ],
      },
      {
        heading: "Why silicone-modified emulsions last longer",
        paragraphs: [
          "Standard exterior paints gradually absorb surface moisture during weeks of continuous downpour. Exotica Exterior Emulsion provides a washable acrylic finish that resists water and algae growth.",
        ],
      },
    ],
  },
  {
    slug: "pu-vs-waterborne-wood-coatings",
    title: "2K PU vs. Waterborne Wood Finish: Choosing the Right Protection for Teak & Oak",
    category: "Wood & Metal",
    publishedAt: "September 2026",
    readTime: "4 min read",
    author: "Vikram Rao, Wood Finish Specialist",
    excerpt:
      "Compare scratch hardness, dry times, clarity on pale oak, and odor control before finishing dining tables, wardrobes, and main doors.",
    image: "/images/hero-interior.webp",
    relatedProductSlug: "duralux-synthetic",
    sections: [
      {
        heading: "When to choose 2-Pack Solvent PU",
        paragraphs: [
          "Dining tables, kitchen cabinet fronts, and exterior main doors face constant abrasion, water rings, and UV sunlight. A two-component polyurethane system cross-links into a dense, heat-resistant shield available from dead matte to mirror gloss.",
        ],
      },
      {
        heading: "When Waterborne PU wins indoors",
        paragraphs: [
          "For occupied bedroom renovations, children's furniture, or quick weekend turnarounds, ask about drying time and ventilation requirements before choosing a waterborne finish.",
        ],
      },
    ],
  },
  {
    slug: "how-to-calculate-exact-paint-litres",
    title: "How Much Paint Do You Really Need? Avoiding Under-Ordering & Excess Waste",
    category: "Application Guides",
    publishedAt: "August 2026",
    readTime: "3 min read",
    author: "Amber Technical Desk",
    excerpt:
      "A practical walkthrough on measuring wall area, subtracting doors and windows, accounting for porous fresh plaster, and picking pack sizes.",
    image: "/images/amber-buckets.webp",
    relatedProductSlug: "wall-smart-int-ext",
    sections: [
      {
        heading: "The role of primer in your final coverage",
        paragraphs: [
          "Bare skim putty and fresh cement plaster drink up topcoat emulsion rapidly if left unprimed. Wall Smart Int?Ext Cement Primer seals porous cement and reduces paint absorption.",
        ],
      },
      {
        heading: "Always batch-tint the whole room together",
        paragraphs: [
          "Measure length, width, and ceiling height carefully—or ask our dealer team—so all litres for a continuous wall are tinted in a single pack combination (e.g., 10L + 4L) rather than ordering an emergency 1L refill mid-project.",
        ],
      },
    ],
  },
];
