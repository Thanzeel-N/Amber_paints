"use client";

import { useState } from "react";
import Link from "next/link";
import { Calculator, Check, Download, MessageCircle } from "lucide-react";
import type { Product } from "@/data/products";
import { getWhatsAppUrl } from "@/data/company";

export function ProductDetailInteractive({ product }: { product: Product }) {
  const [selectedPack, setSelectedPack] = useState(
    product.packSizes[Math.min(1, product.packSizes.length - 1)]
  );
  const [areaSqFt, setAreaSqFt] = useState<string>("600");
  const [downloaded, setDownloaded] = useState(false);

  const parsedArea = Math.max(0, Number(areaSqFt) || 0);
  const estimatedLitres =
    parsedArea > 0
      ? Math.ceil((parsedArea * product.recommendedCoats) / product.coverageSqFtPerLitre)
      : 0;

  const handleDownloadTds = () => {
    const tdsContent = [
      `AMBER PAINTS — TECHNICAL DATA SHEET (TDS)`,
      `========================================`,
      `Product Name: ${product.name}`,
      `Category: ${product.categoryLabel}`,
      `Surface Type: ${product.surfaceType}`,
      `Finish / Sheen: ${product.finish}`,
      `Recommended Coats: ${product.recommendedCoats}`,
      `Theoretical Coverage: ${product.coverageSqFtPerLitre} sq.ft / Litre / coat`,
      `Touch Dry Time: ${product.dryTime}`,
      `Recoat Window: ${product.recoatWindow}`,
      `Dilution Ratio: ${product.dilution}`,
      `VOC Profile: ${product.vocLevel}`,
      `Available Pack Sizes: ${product.packSizes.join(", ")}`,
      `Warranty / Standard: ${product.warranty}`,
      ``,
      `KEY BENEFITS:`,
      ...product.benefits.map((b, i) => `  ${i + 1}. ${b}`),
      ``,
      `APPLICATION PROCEDURE:`,
      ...product.applicationSteps.map((s, i) => `  Step ${i + 1}: ${s}`),
      ``,
      `Support: care@amberpaints.com | Toll-Free: 1800 120 2623`,
    ].join("\n");

    const blob = new Blob([tdsContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${product.slug}-tds.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Pack Size Picker */}
      <div>
        <p className="font-mono text-[11px] font-semibold tracking-wider text-primary uppercase">
          Available Pack Sizes
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {product.packSizes.map((pack) => {
            const active = pack === selectedPack;
            return (
              <button
                key={pack}
                type="button"
                onClick={() => setSelectedPack(pack)}
                className={`min-h-[42px] min-w-[70px] cursor-pointer border px-4 font-mono text-xs font-bold uppercase transition-colors ${
                  active
                    ? "border-foreground bg-foreground text-white"
                    : "border-border-subtle bg-surface text-foreground hover:border-primary"
                }`}
              >
                {pack}
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Inline Estimator */}
      <div className="border border-border-subtle bg-background p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-foreground uppercase">
            <Calculator className="h-4 w-4 text-accent" />
            Quick Estimate ({product.recommendedCoats} coat
            {product.recommendedCoats > 1 ? "s" : ""})
          </div>
          <Link
            href="/calculator"
            className="font-mono text-[11px] font-semibold text-accent uppercase hover:underline"
          >
            Full Room Calculator →
          </Link>
        </div>

        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="flex flex-1 items-center gap-2 text-xs font-semibold text-ink-muted">
            Wall Area (sq.ft):
            <input
              type="number"
              min={10}
              max={100000}
              value={areaSqFt}
              onChange={(e) => setAreaSqFt(e.target.value)}
              className="h-10 w-28 border border-border-subtle bg-surface px-3 font-mono text-sm font-bold text-foreground tabular-nums focus:border-foreground focus:outline-none"
            />
          </label>
          <div className="border border-border-subtle bg-surface px-4 py-2 font-mono text-xs tabular-nums">
            Required:{" "}
            <span className="font-bold text-accent">{estimatedLitres} L</span>{" "}
            <span className="text-primary">
              (@ {product.coverageSqFtPerLitre} sq.ft/L)
            </span>
          </div>
        </div>
      </div>

      {/* Primary Actions */}
      <div className="flex flex-wrap gap-3">
        <a
          href={getWhatsAppUrl(
            `Hello Amber Paints! I would like to order *${product.name}* (Pack: ${selectedPack}, Est. ${estimatedLitres}L for ${parsedArea} sq.ft).`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#15803D] px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#166534]"
        >
          <MessageCircle className="h-4 w-4" />
          Order {selectedPack} on WhatsApp
        </a>

        <Link
          href={`/contact?product=${encodeURIComponent(product.name)}&pack=${encodeURIComponent(selectedPack)}`}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-border-subtle bg-surface px-5 py-3 text-xs font-semibold tracking-wider text-foreground uppercase transition-colors hover:bg-surface-muted"
        >
          Dealer / Quote Form
        </Link>

        <button
          type="button"
          onClick={handleDownloadTds}
          className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full border border-border-subtle bg-surface px-5 py-3 text-xs font-semibold tracking-wider text-foreground uppercase transition-colors hover:bg-surface-muted"
        >
          {downloaded ? (
            <>
              <Check className="h-4 w-4 text-emerald-700" />
              TDS Downloaded
            </>
          ) : (
            <>
              <Download className="h-4 w-4 text-accent" />
              Download TDS
            </>
          )}
        </button>
      </div>
    </div>
  );
}
