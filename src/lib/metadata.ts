import type { Metadata } from "next";
import { RESORT_INFO } from "@/data/resort";

export function createPageMetadata(opts: {
  title: string;
  description: string;
  image?: string;
}): Metadata {
  const image = opts.image ?? "/images/property/lagoon-aerial.jpg";
  return {
    title: opts.title,
    description: opts.description,
    openGraph: {
      title: `${opts.title} | ${RESORT_INFO.name}`,
      description: opts.description,
      siteName: RESORT_INFO.name,
      images: [{ url: image, width: 1400, height: 900, alt: opts.title }],
    },
  };
}
