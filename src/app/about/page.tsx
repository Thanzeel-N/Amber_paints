import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, Factory, Leaf, ShieldCheck } from "lucide-react";
import { BRAND_INFO, COMPANY_PILLARS, COMPANY_STATS } from "@/data/company";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Amber Paints' two decades of architectural coating manufacturing, R&D quality standards, and dealer network.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Editorial Header */}
      <section className="border-b border-border-subtle bg-surface py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-semibold tracking-[0.2em] text-accent uppercase">
                Since {BRAND_INFO.foundedYear} · {BRAND_INFO.yearsExperience}
              </p>
              <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                Built on honest chemistry &amp; climate-ready colour.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
                {BRAND_INFO.legalName} began in Palakkad with one conviction: regional
                homes and commercial facades deserve architectural coatings tailored to
                intense tropical heat, monsoon humidity, and healthy indoor air.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="inline-flex min-h-[44px] items-center gap-2 bg-foreground px-6 py-2.5 font-mono text-xs font-semibold tracking-wider text-white uppercase hover:bg-accent"
                >
                  Explore Formulations <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/contact?tab=dealer"
                  className="inline-flex min-h-[44px] items-center gap-2 border border-border-subtle bg-background px-6 py-2.5 font-mono text-xs font-semibold tracking-wider text-foreground uppercase hover:border-foreground"
                >
                  Partner With Us
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/11] overflow-hidden border border-border-subtle bg-surface-muted shadow-lg">
                <Image
                  src="/images/amber-buckets.jpg"
                  alt="Amber Paints architectural coating containers and studio finishes"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="border-b border-border-subtle bg-background">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-border-subtle px-4 sm:grid-cols-4 sm:divide-x sm:divide-y-0 sm:px-6">
          {COMPANY_STATS.map((s) => (
            <div key={s.label} className="px-4 py-8 text-center">
              <p className="font-serif text-3xl font-semibold text-foreground tabular-nums sm:text-4xl">
                {s.value}
              </p>
              <p className="mt-1 font-mono text-[11px] font-semibold tracking-wider text-primary uppercase">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Manufacturing & Sustainability */}
      <section className="py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 border border-border-subtle bg-surface md:grid-cols-3 md:divide-x md:divide-border-subtle">
            <div className="border-b border-border-subtle p-7 md:border-b-0">
              <Factory className="h-6 w-6 text-accent" />
              <h2 className="mt-4 font-serif text-2xl font-semibold text-foreground">
                Twin Manufacturing Units
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Automated bead-milling and tinting-base plants in Palakkad (Kerala) and
                Coimbatore (Tamil Nadu) dispatch fresh stock rapidly across South India.
              </p>
            </div>

            <div className="border-b border-border-subtle p-7 md:border-b-0">
              <Leaf className="h-6 w-6 text-accent" />
              <h2 className="mt-4 font-serif text-2xl font-semibold text-foreground">
                Zero Heavy Metals &amp; Low-VOC
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Our waterborne emulsions carry zero added lead, mercury, arsenic, or
                APEO, paired with closed-loop washwater recycling inside our factories.
              </p>
            </div>

            <div className="p-7">
              <Award className="h-6 w-6 text-accent" />
              <h2 className="mt-4 font-serif text-2xl font-semibold text-foreground">
                Batch-by-Batch QC Lab
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Every lot undergoes wet-scrub abrasion cycles, glossmeter calibration,
                and spectrophotometer Delta-E shade matching prior to filling.
              </p>
            </div>
          </div>

          <div className="mt-12 border border-border-subtle bg-surface p-8 lg:p-10">
            <div className="flex flex-col justify-between gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-serif text-3xl font-semibold text-foreground">
                  Four Engineering Commitments
                </h2>
                <p className="mt-1 text-sm text-ink-muted">
                  Bridging studio aesthetics for architects with site reliability for contractors.
                </p>
              </div>
              <ShieldCheck className="h-7 w-7 shrink-0 text-accent" />
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              {COMPANY_PILLARS.map((p) => (
                <div key={p.title} className="border border-border-subtle bg-background p-5">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                    {p.metric}
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold text-foreground">{p.title}</h3>
                  <p className="mt-1.5 text-sm text-ink-muted">{p.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
