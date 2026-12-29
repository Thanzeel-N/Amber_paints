"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/data/products";

const NAV_LINKS = [
  { href: "/shades", label: "Shades" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Guides" },
];

const CATEGORY_SWATCHES: Record<string, string> = {
  "interior-emulsions": "#E5B469",
  "exterior-emulsions": "#58788E",
  primers: "#E8DDD1",
  epoxy: "#7D9178",
  enamels: "#2E3238",
  "tile-coatings": "#D4C6B8",
};

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const [productsMenuPath, setProductsMenuPath] = useState<string | null>(null);

  const isHome = pathname === "/";
  const mobileOpen = mobileMenuPath === pathname;
  const productsMenuOpen = productsMenuPath === pathname;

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
            <Image src="/amber-paints.svg?v=2" alt="Amber Paints" width={134} height={42} className="h-auto w-28 sm:w-[134px]" />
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
                  ? "bg-surface text-accent shadow-xs"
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
                    ? "bg-surface text-accent shadow-xs"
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
                      <span>All Products</span>
                      <span>→</span>
                    </Link>
                    <div className="mt-1 space-y-0.5 border-t border-border-subtle pt-1.5">
                      {PRODUCT_CATEGORIES.map((cat) => (
                        <Link
                          key={cat.slug}
                          href={`/products/category/${cat.slug}`}
                          className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-foreground/85 transition-colors hover:bg-background hover:text-accent"
                        >
                          <span
                            className="h-3 w-3 shrink-0 rounded-full border border-black/15"
                            style={{
                              backgroundColor: CATEGORY_SWATCHES[cat.slug] ?? "var(--accent)",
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
                    ? "bg-surface text-accent shadow-xs"
                    : "text-ink-muted hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Contact and mobile navigation */}
          <div className="flex items-center gap-2">
            <Link href="/contact" className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 text-sm font-semibold text-white hover:bg-accent-hover">
              Contact us
            </Link>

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
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
