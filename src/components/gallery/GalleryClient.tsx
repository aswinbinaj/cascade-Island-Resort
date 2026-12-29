"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { GALLERY_IMAGES } from "@/data/gallery";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Lightbox } from "./Lightbox";
import { GalleryCategory } from "@/types";
import { cn } from "@/lib/utils";

const CATEGORIES: GalleryCategory[] = [
  "All",
  "The Island",
  "Accommodation",
  "Dining",
  "Experiences",
  "Events",
];

export function GalleryClient() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return GALLERY_IMAGES;
    return GALLERY_IMAGES.filter((img) => img.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="editorial-container py-12 md:py-16">
      {/* Category Filter Strip */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12 md:mb-16">
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                setSelectedIndex(null);
              }}
              className={cn(
                "px-5 py-2.5 text-[0.72rem] uppercase tracking-[0.18em] rounded-[2px] border transition-colors cursor-pointer",
                active
                  ? "bg-midnight-navy text-warm-ivory border-midnight-navy"
                  : "bg-transparent text-charcoal/80 border-soft-beige hover:border-midnight-navy"
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Responsive Masonry Gallery */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {filtered.map((img, idx) => (
          <motion.div
            key={img.id}
            layout
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="break-inside-avoid"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="block w-full text-left group cursor-pointer focus-visible:outline-champagne-gold"
              aria-label={`Open full view: ${img.title}`}
            >
              <EditorialImage
                src={img.src}
                alt={img.alt}
                aspectClass={
                  img.aspect === "portrait"
                    ? "aspect-[3/4]"
                    : img.aspect === "wide"
                      ? "aspect-[16/10]"
                      : "aspect-[4/3]"
                }
                imageClassName="group-hover:scale-[1.035]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 32vw"
              />
              <div className="mt-3 flex items-baseline justify-between gap-2 pb-2">
                <div>
                  <h2 className="font-serif text-[1.22rem] text-midnight-navy group-hover:text-gold-muted transition-colors leading-snug">
                    {img.title}
                  </h2>
                  <p className="text-[0.74rem] text-muted-grey">{img.location}</p>
                </div>
                <span className="text-[0.65rem] uppercase tracking-[0.16em] text-gold-muted shrink-0">
                  {img.category}
                </span>
              </div>
            </button>
          </motion.div>
        ))}
      </div>

      <Lightbox
        images={filtered}
        currentIndex={selectedIndex}
        onClose={() => setSelectedIndex(null)}
        onSelect={setSelectedIndex}
      />
    </div>
  );
}
