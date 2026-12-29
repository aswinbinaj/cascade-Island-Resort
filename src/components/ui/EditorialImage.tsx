"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface EditorialImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  sizes?: string;
}

export function EditorialImage({
  src,
  alt,
  aspectClass = "aspect-[4/3]",
  className,
  imageClassName,
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 45vw",
}: EditorialImageProps) {
  return (
    <div className={cn("relative overflow-hidden bg-ivory-deep", aspectClass, className)}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={cn(
          "object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
          imageClassName
        )}
      />
    </div>
  );
}
