import Link from "next/link";
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline-light" | "outline-dark" | "gold";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-midnight-navy text-warm-ivory border border-midnight-navy hover:bg-navy-soft hover:border-navy-soft",
  secondary:
    "bg-warm-ivory text-midnight-navy border border-warm-ivory hover:bg-pure-white",
  "outline-light":
    "bg-transparent text-warm-ivory border border-warm-ivory/65 hover:bg-warm-ivory hover:text-midnight-navy",
  "outline-dark":
    "bg-transparent text-midnight-navy border border-midnight-navy/30 hover:border-midnight-navy hover:bg-midnight-navy hover:text-warm-ivory",
  gold:
    "bg-champagne-gold text-midnight-navy border border-champagne-gold hover:bg-[#d3aa59] hover:border-[#d3aa59]",
};

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 text-[0.75rem] font-semibold uppercase tracking-[0.16em] leading-none transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

export function Button({ variant = "primary", className, children, ...props }: ButtonProps) {
  return (
    <button className={cn(BASE_CLASSES, VARIANT_CLASSES[variant], className)} {...props}>
      {children}
    </button>
  );
}

interface ButtonLinkProps {
  href: string;
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}

export function ButtonLink({ href, variant = "primary", className, children }: ButtonLinkProps) {
  return (
    <Link href={href} className={cn(BASE_CLASSES, VARIANT_CLASSES[variant], className)}>
      {children}
    </Link>
  );
}
