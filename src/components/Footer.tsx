import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail, Phone } from "lucide-react";
import { BRAND_INFO } from "@/data/company";
import { FooterVideo } from "./FooterVideo";

const groups = [
  {
    title: "Explore",
    links: [
      ["All products", "/products"],
      ["Colour shades", "/shades"],
      ["Painting guides", "/blog"],
      ["Brochure (PDF)", "/catalogue/amber.pdf"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About us", "/about"],
      ["Dealer enquiries", "/contact?tab=dealer"],
      ["Careers", "/careers"],
      ["Contact us", "/contact"],
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-border-subtle bg-white">
      <FooterVideo />
      <div className="relative">
        <div className="pointer-events-none relative mx-auto flex min-h-72 max-w-7xl flex-col items-start justify-center px-5 py-12 sm:min-h-80 sm:px-6 lg:min-h-[clamp(350px,29vw,520px)]">
          <h2 className="font-serif text-5xl leading-[0.98] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            Let’s talk<br /><span className="text-accent">colour.</span>
          </h2>
          <Link href="/contact" className="pointer-events-auto mt-7 inline-flex min-h-12 items-center gap-5 rounded-full bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-hover">
            Get in touch <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        <div aria-hidden="true" className="pointer-events-none absolute -top-24 bottom-0 left-1/2 -z-10 w-screen -translate-x-1/2 bg-linear-to-b from-transparent via-white/85 via-25% to-white/80" />
        <div className="grid grid-cols-2 gap-x-5 gap-y-9 py-12 sm:gap-x-9 lg:grid-cols-[1.45fr_0.85fr_0.9fr_1.1fr] lg:py-16">
          <div className="col-span-2 sm:col-span-1 lg:col-auto">
            <Link href="/" className="inline-block">
              <Image src="/amber-paints.svg?v=2" alt="Amber Paints" width={165} height={52} />
            </Link>
            <address className="mt-4 max-w-72 text-sm leading-6 text-ink-muted not-italic">
              {BRAND_INFO.hqAddress}
            </address>
            <Link href="/about#production-unit" className="mt-6 inline-flex items-center gap-4 text-primary hover:text-accent">
              <Image src="/procoats.svg" alt="Procoats Paint Industry" width={84} height={63} />
              <span className="border-l border-border-subtle py-2 pl-4 text-xs font-semibold tracking-wider uppercase">
                Production unit
              </span>
            </Link>
          </div>

          {groups.map(({ title, links }) => (
            <nav key={title} aria-label={`Footer ${title}`}>
              <h3 className="mb-3 text-xs font-bold tracking-[0.15em] text-accent uppercase">{title}</h3>
              <ul>
                {links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} prefetch={false} className="inline-flex min-h-10 items-center text-sm font-medium text-ink-muted hover:text-accent hover:underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 sm:col-span-1 sm:col-start-2 sm:row-start-1 lg:col-auto lg:row-auto">
            <h3 className="mb-3 text-xs font-bold tracking-[0.15em] text-accent uppercase">Contact</h3>
            <a href={BRAND_INFO.phoneHref} className="flex min-h-11 items-center gap-3 font-semibold hover:text-accent">
              <Phone className="size-4 shrink-0 text-accent" /> {BRAND_INFO.phone}
            </a>
            <a href={`mailto:${BRAND_INFO.email}`} className="flex min-h-11 items-center gap-3 text-sm font-medium hover:text-accent">
              <Mail className="size-4 shrink-0 text-accent" /> {BRAND_INFO.email}
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-border-subtle py-5 text-sm text-primary">
          <p>© 2026 {BRAND_INFO.legalName}</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-accent">Privacy</Link>
            <Link href="/terms" className="hover:text-accent">Terms</Link>
            <a href="#main-content" aria-label="Back to top" className="grid size-11 place-items-center rounded-full border border-border-subtle transition-colors hover:border-accent hover:text-accent">
              <ArrowUp className="size-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
