"use client";

import { useState } from "react";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Lightbox } from "@/components/gallery/Lightbox";
import { GalleryImage } from "@/types";

interface VillaGalleryProps {
  title: string;
  images: { src: string; alt: string; caption?: string }[];
}

export function VillaGallery({ title, images }: VillaGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const lightboxImages: GalleryImage[] = images.map((img, i) => ({
    id: `villa-img-${i}`,
    src: img.src,
    alt: img.alt,
    title: img.caption ?? title,
    location: title,
    category: "Accommodation",
    aspect: "portrait",
  }));

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {images.map((img, idx) => (
          <button
            key={`${img.src}-${idx}`}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            className="text-left group cursor-pointer block focus-visible:outline-champagne-gold"
            aria-label={`View larger image: ${img.alt}`}
          >
            <EditorialImage
              src={img.src}
              alt={img.alt}
              aspectClass="aspect-[3/4]"
              imageClassName="group-hover:scale-[1.03]"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 28vw"
            />
            {img.caption && (
              <p className="mt-2 text-[0.82rem] leading-snug text-muted-grey">
                {img.caption}
              </p>
            )}
          </button>
        ))}
      </div>

      <Lightbox
        images={lightboxImages}
        currentIndex={selectedIndex}
        onClose={() => setSelectedIndex(null)}
        onSelect={setSelectedIndex}
      />
    </>
  );
}
