import type { Metadata } from "next";

export const SITE_URL = "https://amber.metamorph.live";

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  image = "/images/hero-lounge.webp",
): Metadata {
  const socialTitle = title.includes("Amber Paints") ? title : `${title} | Amber Paints`;
  return {
    title: { absolute: socialTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Amber Paints",
      locale: "en_IN",
      url: path,
      title: socialTitle,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: socialTitle, description, images: [image] },
  };
}
