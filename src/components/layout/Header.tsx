"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { MobileNav } from "./MobileNav";
import { MAIN_NAV_LINKS } from "@/data/resort";
import { useScrollHeader } from "@/hooks/useScrollHeader";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const scrolled = useScrollHeader(56);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const transparentMode = isHome && !scrolled;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          transparentMode
            ? "bg-gradient-to-b from-midnight-navy/75 via-midnight-navy/30 to-transparent py-4 md:py-5"
            : "bg-warm-ivory/97 backdrop-blur-md border-b border-soft-beige py-2.5 md:py-3"
        )}
      >
        <div className="editorial-container flex items-center justify-between gap-4">
          {/* Logo — single responsive instance */}
          <Link
            href="/"
            className="shrink-0 focus-visible:outline-champagne-gold"
            aria-label="Cascade Island — Home"
          >
            <BrandLogo
              variant={transparentMode ? "light" : "dark"}
              size={transparentMode ? "hero" : "header"}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7"
          >
            {MAIN_NAV_LINKS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href + "/"));
              const children =
                "children" in item && Array.isArray(item.children) ? item.children : null;

              if (!children) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "text-[0.8rem] tracking-[0.14em] uppercase font-medium transition-colors duration-300 relative py-2 whitespace-nowrap",
                      transparentMode
                        ? active
                          ? "text-champagne-gold"
                          : "text-warm-ivory/90 hover:text-champagne-gold"
                        : active
                          ? "text-midnight-navy"
                          : "text-charcoal/80 hover:text-midnight-navy"
                    )}
                  >
                    {item.label}
                    {active && (
                      <span
                        className="absolute bottom-0 left-0 right-0 h-px bg-champagne-gold"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              }

              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={item.href}
                    aria-expanded={openDropdown === item.label}
                    className={cn(
                      "inline-flex items-center gap-1 text-[0.8rem] tracking-[0.14em] uppercase font-medium transition-colors duration-300 relative py-2 whitespace-nowrap",
                      transparentMode
                        ? active
                          ? "text-champagne-gold"
                          : "text-warm-ivory/90 hover:text-champagne-gold"
                        : active
                          ? "text-midnight-navy"
                          : "text-charcoal/80 hover:text-midnight-navy"
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "w-3.5 h-3.5 transition-transform duration-300 opacity-70",
                        openDropdown === item.label && "rotate-180"
                      )}
                      strokeWidth={1.6}
                    />
                    {active && (
                      <span
                        className="absolute bottom-0 left-0 right-0 h-px bg-champagne-gold"
                        aria-hidden="true"
                      />
                    )}
                  </Link>

                  <AnimatePresence>
                    {openDropdown === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[290px]"
                      >
                        <div className="bg-warm-ivory border border-soft-beige shadow-[0_18px_50px_-20px_rgba(7,28,53,0.18)] py-3">
                          {children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => setOpenDropdown(null)}
                              className="block px-6 py-3 hover:bg-ivory-deep/75 transition-colors group"
                            >
                              <span className="block font-serif text-[1.15rem] text-midnight-navy group-hover:text-gold-muted transition-colors leading-snug">
                                {child.label}
                              </span>
                              <span className="block mt-0.5 text-[0.74rem] text-muted-grey leading-snug">
                                {child.description}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link
              href="/booking"
              className={cn(
                "px-6 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.2em] border transition-all duration-300 whitespace-nowrap",
                transparentMode
                  ? "border-warm-ivory/75 text-warm-ivory hover:bg-warm-ivory hover:text-midnight-navy"
                  : "border-midnight-navy bg-midnight-navy text-warm-ivory hover:bg-navy-soft"
              )}
            >
              Reserve
            </Link>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex lg:hidden items-center gap-3">
            <Link
              href="/booking"
              className={cn(
                "px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] border transition-colors whitespace-nowrap",
                transparentMode
                  ? "border-warm-ivory/75 text-warm-ivory hover:bg-warm-ivory hover:text-midnight-navy"
                  : "border-midnight-navy bg-midnight-navy text-warm-ivory"
              )}
            >
              Reserve
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className={cn(
                "p-2 rounded-[2px] transition-colors cursor-pointer",
                transparentMode
                  ? "text-warm-ivory hover:bg-warm-ivory/10"
                  : "text-midnight-navy hover:bg-ivory-deep"
              )}
            >
              <Menu className="w-6 h-6" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
