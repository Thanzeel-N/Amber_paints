import { useId } from "react";
import Image from "next/image";
import type { ColorShade } from "@/data/shades";

function getLuminance(hex: string): number {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return 0.5;
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const toLinear = (c: number) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function getCategoryLabel(use: ColorShade["recommendedUse"]): string {
  if (use === "Interior") return "Interior Emulsion";
  if (use === "Exterior") return "Exterior Emulsion";
  return "Interior & Exterior";
}

export function PaintBucketSwatch({
  shade,
  className = "",
  compact = false,
}: {
  shade: ColorShade;
  className?: string;
  compact?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const isLight = getLuminance(shade.hex) > 0.36;
  const inkColor = isLight ? "#141210" : "#FFFFFF";
  const subInkColor = isLight ? "rgba(20,18,16,0.78)" : "rgba(255,255,255,0.88)";
  const ruleColor = isLight ? "rgba(20,18,16,0.28)" : "rgba(255,255,255,0.35)";
  const categoryText = getCategoryLabel(shade.recommendedUse).toUpperCase();

  return (
    <div
      className={`relative aspect-[1200/896] w-full overflow-hidden bg-[#F2EDE6] ${className}`}
    >
      {/* Original Studio Buckets Photograph (stripe-neutralized for clean tinting) */}
      <Image
        src="/images/amber-buckets-clean.webp"
        alt={`${shade.name} (${shade.code}) — ${categoryText} paint buckets`}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="object-cover"
      />

      {/* Precision Shade Wrap Overlay + Branding inside Exact 1200x896 Bucket Geometry */}
      <svg
        viewBox="0 0 1200 896"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <defs>
          <mask id={`wrap-mask-${uid}`}>
            <rect width="1200" height="896" fill="black" />
            {/* Big 20L Bucket Cylinder */}
            <polygon
              points="263,262 350,271 441,274 532,271 619,262 608,695 525,707 441,711 355,707 275,695"
              fill="white"
            />
            {/* Small 4L Bucket Cylinder */}
            <polygon
              points="691,439 755,445 820,447 885,445 948,439 946,698 885,706 820,708 755,706 692,698"
              fill="white"
            />
            {/* Punch out Big Wire Handle + Grip so real chrome metal sits in front */}
            <polyline
              points="250,302 250,398 285,435 320,461 355,481 390,485 425,485 460,484 495,483 530,465 565,443 600,414 632,374 634,302"
              fill="none"
              stroke="black"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="392" y="475" width="96" height="19" rx="7" fill="black" />
            {/* Punch out Small Wire Handle + Grip */}
            <polyline
              points="684,480 684,550 725,586 750,602 775,613 800,614 825,614 850,614 875,614 900,600 954,545 954,480"
              fill="none"
              stroke="black"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="792" y="605" width="56" height="16" rx="6" fill="black" />
          </mask>
        </defs>

        {/* Shade Colour Wrap blended onto the real bucket studio lighting */}
        <g mask={`url(#wrap-mask-${uid})`} style={{ mixBlendMode: "multiply" }}>
          <rect x="0" y="0" width="1200" height="896" fill={shade.hex} />
        </g>

        {/* Big 20L Bucket Brand Wrap Label (unobstructed below wire handle) */}
        {!compact && (
          <>
            <g transform="translate(441, 588)">
              {/* Crisp Circular Amber Emblem */}
              <circle cx="0" cy="-42" r="24" fill="#FFFFFF" fillOpacity="0.96" />
              <circle
                cx="0"
                cy="-42"
                r="24"
                stroke="rgba(20,18,16,0.12)"
                strokeWidth="1.5"
              />
              <path
                d="M0 -57 C0 -57 -10 -46 -10 -38.5 C-10 -33.2 -5.5 -29 0 -29 C5.5 -29 10 -33.2 10 -38.5 C10 -46 0 -57 0 -57 Z"
                fill="#D97706"
              />
              <circle cx="2.5" cy="-38" r="2.8" fill="#FEF3C7" />

              {/* AMBER PAINTS Wordmark */}
              <text
                x="0"
                y="12"
                textAnchor="middle"
                fill={inkColor}
                fontSize="36"
                fontWeight="700"
                letterSpacing="4.5"
                style={{ fontFamily: '"Outfit", system-ui, sans-serif' }}
              >
                AMBER PAINTS
              </text>

              <line x1="-58" y1="26" x2="58" y2="26" stroke={ruleColor} strokeWidth="1.5" />

              {/* Small Category Text */}
              <text
                x="0"
                y="50"
                textAnchor="middle"
                fill={subInkColor}
                fontSize="16"
                fontWeight="600"
                letterSpacing="3.2"
                style={{ fontFamily: '"DM Sans", system-ui, sans-serif' }}
              >
                {categoryText}
              </text>
            </g>

            {/* Small 4L Bucket Co-Brand Emblem (unobstructed above wire handle) */}
            <g transform="translate(820, 526)">
              <circle cx="0" cy="-18" r="14" fill="#FFFFFF" fillOpacity="0.96" />
              <path
                d="M0 -27 C0 -27 -6 -20.5 -6 -16 C-6 -12.8 -3.3 -10.5 0 -10.5 C3.3 -10.5 6 -12.8 6 -16 C6 -20.5 0 -27 0 -27 Z"
                fill="#D97706"
              />
              <text
                x="0"
                y="16"
                textAnchor="middle"
                fill={inkColor}
                fontSize="20"
                fontWeight="700"
                letterSpacing="3"
                style={{ fontFamily: '"Outfit", system-ui, sans-serif' }}
              >
                AMBER
              </text>
              <text
                x="0"
                y="34"
                textAnchor="middle"
                fill={subInkColor}
                fontSize="9.5"
                fontWeight="600"
                letterSpacing="1.8"
                style={{ fontFamily: '"DM Sans", system-ui, sans-serif' }}
              >
                {shade.recommendedUse.toUpperCase()}
              </text>
            </g>
          </>
        )}
      </svg>
    </div>
  );
}
