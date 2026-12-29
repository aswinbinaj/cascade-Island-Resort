import Image from "next/image";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  image: string;
  imageAlt: string;
  compact?: boolean;
  align?: "left" | "center";
  children?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  compact = false,
  align = "center",
  children,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative w-full overflow-hidden flex items-end bg-midnight-navy",
        compact
          ? "min-h-[46vh] pt-40 pb-14 md:pt-48 md:pb-16"
          : "min-h-[62vh] md:min-h-[70vh] pt-44 pb-16 md:pt-52 md:pb-24"
      )}
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-78"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-midnight-navy/90 via-midnight-navy/42 to-midnight-navy/45"
        aria-hidden="true"
      />

      <div className="relative z-10 editorial-container w-full">
        <div
          className={cn(
            align === "center" ? "text-center mx-auto max-w-3xl" : "max-w-3xl"
          )}
        >
          <p className="type-eyebrow text-champagne-gold mb-5">{eyebrow}</p>
          <h1 className="type-page text-warm-ivory">{title}</h1>
          {description && (
            <p
              className={cn(
                "mt-6 text-[0.98rem] md:text-[1.08rem] leading-[1.8] text-warm-ivory/82",
                align === "center" ? "max-w-2xl mx-auto" : "max-w-xl"
              )}
            >
              {description}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}
