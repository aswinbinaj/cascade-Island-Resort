import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
  size?: "header" | "hero" | "footer";
  className?: string;
}

/**
 * Official Cascade Island oval crest logo (transparent outer edge).
 * Ratio: 840 × 593 (~1.416 : 1)
 */
export function BrandLogo({
  variant = "dark",
  compact = false,
  size,
  className,
}: BrandLogoProps) {
  const resolvedSize = size ?? (compact ? "header" : "hero");
  const dimensions =
    resolvedSize === "footer"
      ? "h-[84px] md:h-[96px] w-auto"
      : resolvedSize === "hero"
        ? "h-[44px] sm:h-[54px] md:h-[64px] w-auto"
        : "h-[42px] md:h-[50px] w-auto";

  return (
    <span className={cn("inline-flex items-center select-none shrink-0", className)}>
      <Image
        src="/logo/cascade-island-logo.png"
        alt="Cascade Island — Private Kerala Backwater Sanctuary"
        width={840}
        height={593}
        priority={resolvedSize !== "footer"}
        className={cn(
          dimensions,
          "object-contain transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          variant === "light" && "drop-shadow-[0_4px_14px_rgba(4,16,33,0.45)]"
        )}
      />
    </span>
  );
}
