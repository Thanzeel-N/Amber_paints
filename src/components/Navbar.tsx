"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/data/products";
import { getWhatsAppUrl } from "@/data/company";

const NAV_LINKS = [
  { href: "/shades", label: "Shades" },
  { href: "/calculator", label: "Calculator" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const CATEGORY_SWATCHES: Record<string, string> = {
  "interior-emulsions": "#E5B469",
  "exterior-emulsions": "#58788E",
  primers: "#E8DDD1",
  waterproofing: "#7D9178",
  enamels: "#2E3238",
  "wood-coatings": "#9A5B1A",
  thinners: "#D4C6B8",
};

export function BrandMark() {
  return (
    <svg
      width="36"
      height="38"
      viewBox="0 -5 45 47"
      fill="none"
      aria-hidden="true"
      className="shrink-0 overflow-visible"
    >
      {/* Amber Paints Circular Drop Emblem */}
      <circle cx="18" cy="24" r="16" fill="#141210" />
      <path
        d="M18 15C18 15 12.2 21.5 12.2 25.8C12.2 29.0 14.8 31.6 18 31.6C21.2 31.6 23.8 29.0 23.8 25.8C23.8 21.5 18 15 18 15Z"
        fill="#D97706"
      />
      <circle cx="19.5" cy="26.2" r="2" fill="#FEF3C7" />

      {/* Festive Tilted Christmas Cap */}
      <g transform="translate(24, 11) rotate(20)">
        <path
          d="M-9.5 -2C-8.5 -10.5 -1 -14.5 7 -13C12 -11.5 14.5 -6.5 13.8 -2H9.5Z"
          fill="#DC2626"
        />
        <path
          d="M6.5 -12.8C10.5 -11.2 12.8 -6.8 12.2 -2H9.5C10.2 -5.5 8.8 -9.5 6.5 -12.8Z"
          fill="#B91C1C"
        />
        <rect
          x="-11"
          y="-2.6"
          width="21"
          height="5.2"
          rx="2.6"
          fill="#FFFFFF"
          stroke="#D6D3D1"
          strokeWidth="1"
        />
        <circle
          cx="14"
          cy="-1.2"
          r="3.2"
          fill="#FFFFFF"
          stroke="#D6D3D1"
          strokeWidth="1"
        />
      </g>
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const [productsMenuPath, setProductsMenuPath] = useState<string | null>(null);

  const isHome = pathname === "/";
  const mobileOpen = mobileMenuPath === pathname;
  const productsMenuOpen = productsMenuPath === pathname;
  const whatsappHref = getWhatsAppUrl(
    "Hello Amber Paints! I would like product details and pricing."
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuPath(null);
        setProductsMenuPath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`${
        isHome ? "fixed top-4 inset-x-0" : "sticky top-3 mx-auto w-full pt-1"
      } z-40 px-3 sm:px-6 pointer-events-none`}
    >
      <div className="mx-auto max-w-6xl pointer-events-auto">
        {/* Floating Frosted Capsule */}
        <div className="flex h-16 items-center justify-between rounded-full border border-black/10 bg-surface/92 px-3 shadow-[0_10px_30px_rgba(20,18,16,0.08)] backdrop-blur-xl sm:px-4">
          {/* Left: Brand Pill */}
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-full py-1 pr-3 pl-1 transition-opacity hover:opacity-85"
          >
            <BrandMark />
            <span className="font-serif text-lg font-semibold tracking-wide text-foreground sm:text-xl">
              AMBER <span className="text-accent">PAINTS</span>
            </span>
          </Link>

          {/* Center: Minimal Pill Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 rounded-full bg-surface-muted/70 p-1 lg:flex"
          >
            <Link
              href="/"
              className={`rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition-all ${
                pathname === "/"
                  ? "bg-surface text-foreground shadow-xs"
                  : "text-ink-muted hover:text-foreground"
              }`}
            >
              Home
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setProductsMenuPath(pathname)}
              onMouseLeave={() => setProductsMenuPath(null)}
            >
              <button
                type="button"
                aria-expanded={productsMenuOpen}
                onClick={() =>
                  setProductsMenuPath((prev) => (prev === pathname ? null : pathname))
                }
                className={`flex cursor-pointer items-center gap-1 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition-all ${
                  isActive("/products")
                    ? "bg-surface text-foreground shadow-xs"
                    : "text-ink-muted hover:text-foreground"
                }`}
              >
                Paints
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    productsMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {productsMenuOpen && (
                <div className="absolute top-full left-1/2 z-50 w-72 -translate-x-1/2 pt-3">
                  <div className="rounded-2xl border border-border-subtle bg-surface p-2.5 shadow-2xl">
                    <Link
                      href="/products"
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold tracking-wider text-accent uppercase hover:bg-background"
                    >
                      <span>All 7 Paint Systems</span>
                      <span>→</span>
                    </Link>
                    <div className="mt-1 space-y-0.5 border-t border-border-subtle pt-1.5">
                      {PRODUCT_CATEGORIES.map((cat) => (
                        <Link
                          key={cat.slug}
                          href={`/products?category=${cat.slug}`}
                          className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-foreground/85 transition-colors hover:bg-background hover:text-accent"
                        >
                          <span
                            className="h-3 w-3 shrink-0 rounded-full border border-black/15"
                            style={{
                              backgroundColor: CATEGORY_SWATCHES[cat.slug] ?? "#D97706",
                            }}
                          />
                          <span>{cat.name}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition-all ${
                  isActive(link.href)
                    ? "bg-surface text-foreground shadow-xs"
                    : "text-ink-muted hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right: WhatsApp Order Pill + Mobile Menu */}
          <div className="flex items-center gap-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Order or enquire on WhatsApp"
              className="inline-flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-full bg-foreground px-4 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#15803D]"
            >
              <span className="hidden h-2 w-2 rounded-full bg-emerald-400 sm:inline-block" aria-hidden="true" />
              <MessageCircle className="h-4 w-4 sm:hidden" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() =>
                setMobileMenuPath((prev) => (prev === pathname ? null : pathname))
              }
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-background text-foreground transition-colors hover:bg-surface-muted lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Floating Mobile Drawer */}
        {mobileOpen && (
          <div className="mt-2 rounded-3xl border border-border-subtle bg-surface/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden">
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              <Link
                href="/"
                className={`flex min-h-[44px] items-center rounded-xl px-4 text-sm font-medium ${
                  pathname === "/" ? "bg-surface-muted text-accent" : "text-foreground"
                }`}
              >
                Home
              </Link>
              <Link
                href="/products"
                className={`flex min-h-[44px] items-center rounded-xl px-4 text-sm font-medium ${
                  isActive("/products") ? "bg-surface-muted text-accent" : "text-foreground"
                }`}
              >
                All Paints
              </Link>
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex min-h-[44px] items-center rounded-xl px-4 text-sm font-medium ${
                    isActive(link.href)
                      ? "bg-surface-muted text-accent"
                      : "text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#15803D] px-5 text-xs font-semibold tracking-wider text-white uppercase"
              >
                <MessageCircle className="h-4 w-4" />
                Order on WhatsApp
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
