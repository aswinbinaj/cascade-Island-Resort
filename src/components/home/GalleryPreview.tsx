"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { GALLERY_IMAGES } from "@/data/gallery";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Lightbox } from "@/components/gallery/Lightbox";
import { Reveal } from "@/components/ui/Reveal";

export function GalleryPreview() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const previewIds = [
    "gal-prop-lagoon",
    "gal-prop-kayaks",
    "gal-prop-dining",
    "gal-room-1",
    "gal-prop-net",
    "gal-prop-archway",
  ];
  const preview = previewIds
    .map((id) => GALLERY_IMAGES.find((img) => img.id === id))
    .filter((img): img is (typeof GALLERY_IMAGES)[number] => Boolean(img));

  return (
    <section className="section-pad surface-paper">
      <div className="editorial-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <SectionHeading
            eyebrow="Visual Journal"
            title="Glimpses of Stillness"
            description="Quiet coastal light, heritage timber craft, and the culinary spirit of Cascade Island."
          />
          <Link
            href="/gallery"
            className="link-editorial text-[0.76rem] font-medium uppercase tracking-[0.2em] text-midnight-navy shrink-0"
          >
            View Full Gallery
            <ArrowRight className="w-4 h-4 text-champagne-gold" strokeWidth={1.6} />
          </Link>
        </div>

        {/* Editorial staggered masonry layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {preview.map((img, idx) => (
            <Reveal key={img.id} delay={idx * 0.05} className="break-inside-avoid">
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="block w-full text-left group cursor-pointer focus-visible:outline-champagne-gold"
                aria-label={`Open photograph: ${img.title}`}
              >
                <EditorialImage
                  src={img.src}
                  alt={img.alt}
                  aspectClass={
                    img.aspect === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]"
                  }
                  imageClassName="group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 32vw"
                />
                <div className="mt-2.5 flex items-baseline justify-between gap-2">
                  <span className="font-serif text-[1.12rem] text-midnight-navy group-hover:text-gold-muted transition-colors">
                    {img.title}
                  </span>
                  <span className="text-[0.68rem] uppercase tracking-[0.16em] text-muted-grey">
                    {img.category}
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Lightbox
        images={preview}
        currentIndex={selectedIndex}
        onClose={() => setSelectedIndex(null)}
        onSelect={setSelectedIndex}
      />
    </section>
  );
}
