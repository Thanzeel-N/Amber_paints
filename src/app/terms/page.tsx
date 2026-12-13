import { pageMetadata } from "@/data/site";
import type { Metadata } from "next";
import { BRAND_INFO } from "@/data/company";

export const metadata: Metadata = pageMetadata(
  "/terms",
  "Terms of Use",
  "Terms of use and colour representation disclaimers for Amber Paints.",
);

export default function TermsPage() {
  return (
    <div className="py-14 lg:py-18">
      <div className="mx-auto max-w-3xl space-y-6 px-4 sm:px-6">
        <h1 className="font-serif text-4xl font-semibold text-foreground">
          Terms of Use
        </h1>
        <p className="text-sm text-primary">Effective: December 2026 · {BRAND_INFO.legalName}</p>
        <div className="space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base">
          <p>
            Digital colour swatches displayed on our website and Shade Explorer are
            close visual approximations calibrated for sRGB screens. Actual dry paint
            appearance varies with ambient daylight, wall texture, sheen level, and
            substrate priming. Always verify with a physical Amber Paints shade card or
            trial sample pot before bulk tinting.
          </p>
          <p>
            Paint coverage figures assume sound, properly primed surfaces under
            normal application conditions. Porous or textured masonry may require
            additional litres.
          </p>
        </div>
      </div>
    </div>
  );
}
