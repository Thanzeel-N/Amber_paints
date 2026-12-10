import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/data/company";

export function WhatsAppFloat() {
  const url = getWhatsAppUrl(
    "Hello Amber Paints! I would like product details and pricing for my painting project."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order or enquire on WhatsApp"
      className="fixed right-5 bottom-5 z-40 inline-flex h-13 items-center gap-2.5 rounded-full bg-[#15803D] px-5 text-xs font-semibold tracking-wider text-white uppercase shadow-lg transition-all duration-200 hover:scale-[1.03] hover:bg-[#166534]"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Order</span>
    </a>
  );
}
