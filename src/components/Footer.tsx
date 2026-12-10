import Link from "next/link";
import { BrandMark } from "./Navbar";
import { BRAND_INFO, getWhatsAppUrl } from "@/data/company";

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <BrandMark />
              <span className="font-serif text-xl font-semibold tracking-wide text-foreground">
                AMBER <span className="text-accent">PAINTS</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
              Architectural emulsions, monsoon-proof exterior coatings, primers,
              waterproofing membranes, and wood finishes manufactured for lasting homes.
            </p>
            <p className="mt-4 text-xs text-primary">{BRAND_INFO.hqAddress}</p>
            <p className="mt-2 text-xs font-medium text-foreground">
              WhatsApp Orders:{" "}
              <a
                href={getWhatsAppUrl("Hello Amber Paints! I have a product enquiry.")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                {BRAND_INFO.whatsappDisplay}
              </a>
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-widest text-primary uppercase">
              Paints &amp; Tools
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              <li>
                <Link href="/products" className="hover:text-foreground">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/shades" className="hover:text-foreground">
                  Colour Shades
                </Link>
              </li>
              <li>
                <Link href="/calculator" className="hover:text-foreground">
                  Paint Calculator
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-foreground">
                  Painting Guides
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-widest text-primary uppercase">
              Company
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
              <li>
                <Link href="/about" className="hover:text-foreground">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact?tab=dealer" className="hover:text-foreground">
                  Dealer Network
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-foreground">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-foreground">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-border-subtle pt-6 text-xs text-primary sm:flex-row sm:items-center">
          <p>© 2026 {BRAND_INFO.legalName}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-foreground">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-foreground">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
