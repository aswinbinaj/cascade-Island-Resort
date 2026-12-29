import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  className,
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        align === "center" ? "text-center mx-auto max-w-3xl" : "max-w-3xl",
        className
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "type-eyebrow mb-4",
            isDark ? "text-champagne-gold" : "text-gold-muted"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "type-section",
          isDark ? "text-warm-ivory" : "text-midnight-navy"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-4 text-[0.97rem] md:text-[1rem] leading-[1.78] max-w-2xl",
            align === "center" && "mx-auto",
            isDark ? "text-warm-ivory/78" : "text-muted-grey"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
