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


// Sources: https://www.ipcaonline.com/governing-body/kerala-region.html
// https://www.knowyourgst.com/gst-number-search/amber-paint-industries-32ACPPA2542J1ZV/
// Confirm current registered details and WhatsApp availability before launch.
export const BRAND_INFO = {
  "name": "Amber Paints",
  "legalName": "Amber Paint Industries",
  "tagline": "Protection for Kerala weather",
  "email": "paints.amber@gmail.com",
  "supportEmail": "paints.amber@gmail.com",
  "dealerEmail": "paints.amber@gmail.com",
  "phone": "+91 94477 80300",
  "phoneHref": "tel:+919447780300",
  "whatsappNumber": "919447780300",
  "whatsappDisplay": "+91 94477 80300",
  "hqAddress": "27/9A, Salamath Road, Malamkulam, Manjeri, Malappuram, Kerala 676122, India",
  "hours": "Please call to confirm visiting hours."
};
export function getWhatsAppUrl(message: string): string {
  const cleanDigits = BRAND_INFO.whatsappNumber.replace(/\D/g, "");
  return "https://wa.me/" + cleanDigits + "?text=" + encodeURIComponent(message);
}
export const COMPANY_STATS: { label: string; value: string }[] = [];
export const COMPANY_PILLARS: CompanyPillar[] = [
  { title: "Protection for Kerala Weather", description: "Explore exterior finishes and surface preparation for strong sun and seasonal monsoon rain.", metric: "Kerala Weather", iconName: "layers" },
  { title: "Product Enquiries", description: "Contact Amber Paints to discuss your surface, preferred finish, and current product availability.", metric: "Contact Amber Paints", iconName: "sparkles" },
  { title: "Trade Enquiries", description: "For wholesale purchases or dealership enquiries, contact the business directly in Manjeri.", metric: "Direct Contact", iconName: "shield" },
];
// Publish only customer-approved reviews and confirmed vacancies.
export const TESTIMONIALS: Testimonial[] = [];
export const CAREER_OPENINGS: CareerOpening[] = [];
// Business location; not a separate authorised retail dealer.
export const DEALER_LOCATIONS: DealerLocation[] = [{
  id: "amber-manjeri", name: "Amber Paints — Manjeri", city: "Manjeri", state: "Kerala",
  address: BRAND_INFO.hqAddress, phone: BRAND_INFO.phone,
  services: ["Product Enquiries", "Wholesale Enquiries", "Dealer Enquiries"],
}];
