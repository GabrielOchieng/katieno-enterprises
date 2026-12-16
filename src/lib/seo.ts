import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

/** Builds per-page title/description/canonical/OG metadata on top of the root defaults. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `${siteConfig.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url,
      siteName: siteConfig.name,
      title: `${title} | ${siteConfig.name}`,
      description,
      images: ["/images/hero-highway-truck.jpg"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: ["/images/hero-highway-truck.jpg"],
    },
  };
}
