"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/data/company";

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
}

const DEFAULT_SLIDES: HeroSlide[] = [
  {
    id: "interior",
    image: "/images/hero-interior.jpg",
    alt: "Modern living room interior painted with Amber Paints washable emulsions",
    eyebrow: "Amber Paints · Interior Emulsions",
    headline: "Quality Paints Built for Every Wall.",
    subtitle:
      "Washable low-VOC interior emulsions crafted for calm, durable rooms that stay fresh for years.",
    ctaLabel: "Explore Interior Paints",
    ctaHref: "/products?category=interior-emulsions",
  },
  {
    id: "exterior",
    image: "/images/exterior-villa.jpg",
    alt: "Contemporary residence exterior protected by Amber WeatherGuard coatings",
    eyebrow: "Amber Paints · Exterior Protection",
    headline: "Monsoon & UV Shield That Endures.",
    subtitle:
      "Silicone-armored exterior finishes engineered to repel heavy rain, fungal algae, and harsh sun fade.",
    ctaLabel: "Explore Exterior Paints",
    ctaHref: "/products?category=exterior-emulsions",
  },
  {
    id: "bedroom",
    image: "/images/hero-bedroom.jpg",
    alt: "Sunlit contemporary bedroom painted in soft sage and warm limestone matte walls",
    eyebrow: "Amber Paints · Ultra-Low VOC",
    headline: "Breathable Finishes Safe for Homes.",
    subtitle:
      "Zero added lead or harsh fumes—curated matte and velvet silk shades ready for same-day living.",
    ctaLabel: "Browse Colour Shades",
    ctaHref: "/shades",
  },
  {
    id: "brand",
    image: "/images/amber-buckets.jpg",
    alt: "Amber Paints branded 20L and 4L architectural paint buckets",
    eyebrow: "Amber Paints · 1L to 20L Packs",
    headline: "Trusted Colour, Direct From Our Plant.",
    subtitle:
      "1,400+ computerized shades across emulsions, primers, waterproofing, enamels, and wood PU coatings.",
    ctaLabel: "Browse All Products",
    ctaHref: "/products",
  },
];

export function HeroSlider({ slides = DEFAULT_SLIDES }: { slides?: HeroSlide[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const count = slides.length;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (isPaused || count <= 1) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = setInterval(goNext, 5000);
    return () => clearInterval(timer);
  }, [isPaused, count, goNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 45) {
      if (delta > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") goNext();
    else if (e.key === "ArrowLeft") goPrev();
  };

  const activeSlide = slides[activeIndex] ?? slides[0];
  const whatsappUrl = getWhatsAppUrl(
    `Hello Amber Paints! I saw "${activeSlide.headline}" and would like product pricing & dealer details.`
  );

  return (
    <section
      aria-label="Featured Amber Paints showcase"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="relative min-h-[82vh] w-full overflow-hidden bg-[#181614] text-white focus:outline-none"
    >
      {/* Horizontal Multi-Image Sliding Track */}
      <div
        className="flex h-full min-h-[82vh] w-full transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {slides.map((slide, idx) => (
          <div
            key={slide.id}
            aria-hidden={idx !== activeIndex}
            className="relative flex min-h-[82vh] w-full shrink-0 items-end sm:items-center"
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/20 sm:bg-gradient-to-r sm:from-black/72 sm:via-black/35 sm:to-transparent" />

            <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-28 pb-16 sm:px-6 lg:py-24">
              <div className="max-w-xl">
                <p className="text-xs font-semibold tracking-[0.22em] text-amber-300 uppercase">
                  {slide.eyebrow}
                </p>
                <h1 className="mt-3 font-serif text-4xl leading-[1.08] font-semibold tracking-tight text-white sm:text-6xl">
                  {slide.headline}
                </h1>
                <p className="mt-4 text-base leading-relaxed text-stone-200 sm:text-lg">
                  {slide.subtitle}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href={slide.ctaHref}
                    tabIndex={idx === activeIndex ? 0 : -1}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-7 text-xs font-semibold tracking-wider text-foreground uppercase transition-colors hover:bg-amber-400"
                  >
                    {slide.ctaLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={idx === activeIndex ? 0 : -1}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/60 bg-black/30 px-6 text-xs font-semibold tracking-wider text-white uppercase backdrop-blur-xs transition-colors hover:border-[#15803D] hover:bg-[#15803D]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Order on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
