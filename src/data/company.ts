export interface CompanyPillar {
  title: string;
  description: string;
  metric: string;
  iconName: "shield" | "leaf" | "layers" | "sparkles";
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  location: string;
}

export interface DealerLocation {
  id: string;
  name: string;
  city: string;
  state: string;
  address: string;
  phone: string;
  services: string[];
}

export interface CareerOpening {
  id: string;
  title: string;
  department: "R&D & Quality" | "Sales & Distribution" | "Manufacturing" | "Colour Studio";
  location: string;
  type: "Full-time";
  experience: string;
  summary: string;
  responsibilities: string[];
}

export const BRAND_INFO = {
  name: "Amber Paints",
  legalName: "Amber Coatings & Polymers Pvt. Ltd.",
  tagline: "Quality Paints & Protective Coatings Crafted for Every Wall",
  foundedYear: 2004,
  yearsExperience: "22+ Years",
  email: "hello@amberpaints.com",
  supportEmail: "care@amberpaints.com",
  dealerEmail: "dealers@amberpaints.com",
  phone: "+91 484 290 4800",
  tollFree: "1800 120 2623",
  // Replace with your official WhatsApp Business number (country code + digits, no '+' or spaces)
  whatsappNumber: "919847004800",
  whatsappDisplay: "+91 98470 04800",
  hqAddress:
    "Plot 18, Industrial Development Zone, Kanjikode East, Palakkad, Kerala 678621, India",
  plantSecondary: "Unit II — Automated Tint & Polymer Blending Facility, Coimbatore, Tamil Nadu",
  hours: "Monday – Saturday, 9:00 AM – 6:00 PM IST",
};

export function getWhatsAppUrl(message: string): string {
  const cleanDigits = BRAND_INFO.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

export const COMPANY_STATS = [
  { label: "Years of Formulation Craft", value: "22+" },
  { label: "Curated Architectural Shades", value: "1,400+" },
  { label: "Authorized Dealer Partners", value: "680+" },
  { label: "Zero Heavy-Metal Lead Formula", value: "100%" },
];

export const COMPANY_PILLARS: CompanyPillar[] = [
  {
    title: "Monsoon & UV Protection",
    description:
      "Formulated to resist driving rain, fungal algae growth, and sun fading season after season.",
    metric: "Up to 10-Yr Durability",
    iconName: "shield",
  },
  {
    title: "Low-VOC Safe Indoors",
    description:
      "Low odor with zero added lead, mercury, or harsh fumes—safe for occupied homes and bedrooms.",
    metric: "< 15 g/L Ultra-Low VOC",
    iconName: "leaf",
  },
  {
    title: "High Coverage & Rich Finish",
    description:
      "Dense titanium-dioxide pigments deliver smooth, uniform colour in fewer coats and fewer litres.",
    metric: "140–160 sq.ft / L",
    iconName: "layers",
  },
  {
    title: "Precision Shade Tinting",
    description:
      "Computerized tinting across every pack size from 1L to 20L ensures consistent batch-to-batch colour.",
    metric: "1,400+ Shades",
    iconName: "sparkles",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "We used Amber WeatherGuard Max across our two-storey home before monsoon—rainwater beads right off and the white trim still looks freshly painted.",
    author: "Suresh Menon",
    role: "Homeowner",
    location: "Palakkad, Kerala",
  },
  {
    quote:
      "Consistent viscosity, strong hiding in two coats, and zero smell indoors. Our painting crew finishes villas faster with Amber Luxe Silk and XT Wood PU.",
    author: "Ramesh K.",
    role: "Lead Painting Contractor",
    location: "Kochi, Kerala",
  },
  {
    quote:
      "Direct plant dispatch and accurate shade tinting have made Amber Paints our fastest-moving architectural paint line for residential builders.",
    author: "Anand Subramanian",
    role: "Authorized Paint Dealer",
    location: "Coimbatore, Tamil Nadu",
  },
];

export const DEALER_LOCATIONS: DealerLocation[] = [
  {
    id: "dlr-kochi",
    name: "Amber Colour Studio & Hub — Kochi",
    city: "Kochi",
    state: "Kerala",
    address: "42/1180 NH Bypass Road, Vyttila, Ernakulam, Kerala 682019",
    phone: "+91 484 230 7711",
    services: ["Instant Computerized Tinting", "Architect Shade Deck", "Contractor Bulk Supply"],
  },
  {
    id: "dlr-palakkad",
    name: "Amber Flagship Depot — Palakkad",
    city: "Palakkad",
    state: "Kerala",
    address: "NIDA Kanjikode Main Road, Palakkad, Kerala 678621",
    phone: "+91 491 256 8820",
    services: ["Factory Direct Dispatch", "Waterproofing Audit", "Industrial Coatings"],
  },
  {
    id: "dlr-cbe",
    name: "Sri Lakshmi Architectural Coatings",
    city: "Coimbatore",
    state: "Tamil Nadu",
    address: "214 Avinashi Road, Peelamedu, Coimbatore, Tamil Nadu 641004",
    phone: "+91 422 257 3490",
    services: ["Instant Computerized Tinting", "PU Wood Finishing Support", "Home Delivery"],
  },
  {
    id: "dlr-blr",
    name: "Deccan Surface & Shade Gallery",
    city: "Bengaluru",
    state: "Karnataka",
    address: "88 Indiranagar 100 Feet Road, Bengaluru, Karnataka 560038",
    phone: "+91 80 4123 9980",
    services: ["Design Consultation", "Low-VOC Interior Range", "Sampling Pots"],
  },
  {
    id: "dlr-calicut",
    name: "Malabar BuildCare & Paints",
    city: "Kozhikode",
    state: "Kerala",
    address: "19/450 Mavoor Road, Kozhikode, Kerala 673004",
    phone: "+91 495 272 4412",
    services: ["Monsoon Exterior Systems", "Roof Waterproofing", "Contractor Supply"],
  },
];

export const CAREER_OPENINGS: CareerOpening[] = [
  {
    id: "car-rd-chemist",
    title: "Senior Formulation Chemist — Architectural Emulsions",
    department: "R&D & Quality",
    location: "Palakkad, Kerala",
    type: "Full-time",
    experience: "4–7 Years",
    summary:
      "Lead waterborne acrylic emulsion reformulation focused on scrub resistance, stain release, and ultra-low VOC compliance.",
    responsibilities: [
      "Develop high-opacity interior matte and exterior elastomeric resin blends.",
      "Conduct accelerated QUV weathering, wet-scrub, and anti-algal testing.",
      "Collaborate with plant QC teams during pilot-to-production scale-up.",
    ],
  },
  {
    id: "car-tsm-south",
    title: "Territory Sales Manager — Dealer Network",
    department: "Sales & Distribution",
    location: "Kochi / Thrissur, Kerala",
    type: "Full-time",
    experience: "3–6 Years",
    summary:
      "Expand authorized retail tinting counters, support contractor loyalty activations, and manage primary/secondary billing targets.",
    responsibilities: [
      "Onboard new hardware & paint retail partners across assigned districts.",
      "Coordinate painter training clinics and site technical demonstrations.",
      "Drive adoption of Amber Shield Waterproofing and Wood PU product lines.",
    ],
  },
  {
    id: "car-color-spec",
    title: "Architectural Colour Consultant",
    department: "Colour Studio",
    location: "Bengaluru / Kochi",
    type: "Full-time",
    experience: "2–5 Years",
    summary:
      "Curate seasonal fandeck palettes and advise residential architects and builders on exterior & interior surface combinations.",
    responsibilities: [
      "Build curated shade moodboards for architectural studios and flagship showrooms.",
      "Validate digital hex values against physical drawdowns and spectrophotometer data.",
      "Author colour trend briefs for the Amber Paints Inspiration Journal.",
    ],
  },
  {
    id: "car-prod-eng",
    title: "Plant Production & Dispersion Engineer",
    department: "Manufacturing",
    location: "Coimbatore, Tamil Nadu",
    type: "Full-time",
    experience: "2–4 Years",
    summary:
      "Oversee high-speed bead mills, automated tinting base lines, and batch filling consistency across daily plant shifts.",
    responsibilities: [
      "Monitor viscosity, grind fineness (Hegman gauge), and batch yield KPIs.",
      "Enforce zero-effluent washwater recycling and plant safety protocols.",
      "Maintain preventive schedules on automated filling and sealing equipment.",
    ],
  },
];
