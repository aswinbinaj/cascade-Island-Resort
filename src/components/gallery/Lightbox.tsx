"use client";

import Image from "next/image";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { GalleryImage } from "@/types";

interface LightboxProps {
  images: GalleryImage[];
  currentIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}

export function Lightbox({ images, currentIndex, onClose, onSelect }: LightboxProps) {
  const isOpen = currentIndex !== null && images[currentIndex] !== undefined;
  const active = isOpen && currentIndex !== null ? images[currentIndex] : null;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onSelect((currentIndex + 1) % images.length);
      if (e.key === "ArrowLeft") onSelect((currentIndex - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, currentIndex, images.length, onClose, onSelect]);

  return (
    <AnimatePresence>
      {isOpen && active && currentIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-[90] bg-navy-deep/96 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
        >
          {/* Top bar */}
          <div className="flex items-center justify-between text-warm-ivory/80">
            <span className="text-[0.72rem] uppercase tracking-[0.22em]">
              {String(currentIndex + 1).padStart(2, "0")} /{" "}
              {String(images.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close image lightbox"
              className="p-2 text-warm-ivory hover:text-champagne-gold transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" strokeWidth={1.5} />
            </button>
          </div>

          {/* Main Image */}
          <div className="relative flex-1 my-4 flex items-center justify-center min-h-0">
            <button
              type="button"
              onClick={() => onSelect((currentIndex - 1 + images.length) % images.length)}
              aria-label="Previous image"
              className="hidden sm:flex items-center justify-center w-12 h-12 absolute left-0 z-10 text-warm-ivory/80 hover:text-champagne-gold transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-7 h-7" strokeWidth={1.3} />
            </button>

            <motion.div
              key={active.id}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.985 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full h-full max-w-5xl max-h-[74vh]"
            >
              <Image
                src={active.src}
                alt={active.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </motion.div>

            <button
              type="button"
              onClick={() => onSelect((currentIndex + 1) % images.length)}
              aria-label="Next image"
              className="hidden sm:flex items-center justify-center w-12 h-12 absolute right-0 z-10 text-warm-ivory/80 hover:text-champagne-gold transition-colors cursor-pointer"
            >
              <ChevronRight className="w-7 h-7" strokeWidth={1.3} />
            </button>
          </div>

          {/* Caption + mobile nav */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-warm-ivory/10 pt-4 text-warm-ivory">
            <div>
              <p className="font-serif text-[1.4rem] leading-snug">{active.title}</p>
              <p className="text-[0.76rem] uppercase tracking-[0.18em] text-champagne-gold/85 mt-0.5">
                {active.category} · {active.location}
              </p>
            </div>
            <div className="flex sm:hidden items-center gap-3">
              <button
                type="button"
                onClick={() => onSelect((currentIndex - 1 + images.length) % images.length)}
                className="px-4 py-2 border border-warm-ivory/25 text-[0.72rem] uppercase tracking-[0.15em]"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() => onSelect((currentIndex + 1) % images.length)}
                className="px-4 py-2 border border-warm-ivory/25 text-[0.72rem] uppercase tracking-[0.15em]"
              >
                Next
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
