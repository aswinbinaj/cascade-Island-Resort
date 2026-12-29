"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Check, Image as ImageIcon, Printer, Search, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  PRINTED_MENU_CARDS,
  SEAFOOD_PLATTER,
} from "@/data/menus";
import { cn, formatInr } from "@/lib/utils";
import { MenuItem } from "@/types";

interface MenuExplorerProps {
  initialCategorySlug?: string;
  lockCategory?: boolean;
}

type DietFilter = "all" | "veg" | "non-veg";

export function MenuExplorer({
  initialCategorySlug = "all",
  lockCategory = false,
}: MenuExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategorySlug);
  const [dietFilter, setDietFilter] = useState<DietFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCardIndex, setActiveCardIndex] = useState<number | null>(null);

  const visibleCategories = useMemo(() => {
    if (lockCategory && initialCategorySlug !== "all") {
      return MENU_CATEGORIES.filter((c) => c.slug === initialCategorySlug);
    }
    if (selectedCategory === "all") return MENU_CATEGORIES;
    return MENU_CATEGORIES.filter((c) => c.slug === selectedCategory);
  }, [selectedCategory, lockCategory, initialCategorySlug]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (lockCategory && item.categorySlug !== initialCategorySlug) return false;
      if (!lockCategory && selectedCategory !== "all" && item.categorySlug !== selectedCategory)
        return false;
      if (dietFilter === "veg" && !item.isVegetarian) return false;
      if (dietFilter === "non-veg" && item.isVegetarian) return false;
      if (q) {
        const hay = `${item.itemCode ?? ""} ${item.name} ${item.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedCategory, dietFilter, searchQuery, lockCategory, initialCategorySlug]);

  const grouped = useMemo(() => {
    const map = new Map<string, MenuItem[]>();
    for (const cat of visibleCategories) {
      const list = filteredItems.filter((i) => i.categorySlug === cat.slug);
      if (list.length > 0) map.set(cat.slug, list);
    }
    return map;
  }, [visibleCategories, filteredItems]);

  const showPlatter =
    !lockCategory &&
    selectedCategory === "all" &&
    dietFilter !== "veg" &&
    (!searchQuery.trim() ||
      `seafood platter ${SEAFOOD_PLATTER.items.join(" ")}`
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase()));

  return (
    <div>
      {/* Sticky Filter & Category Bar */}
      <div className="sticky top-[62px] md:top-[70px] z-30 bg-warm-ivory/97 backdrop-blur-md border-y border-soft-beige no-print">
        <div className="editorial-container py-4 space-y-3.5">
          {!lockCategory && (
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar lg:overflow-visible lg:flex-wrap pb-0.5">
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={cn(
                  "inline-flex items-center justify-center h-[38px] px-4 text-[0.75rem] font-semibold uppercase tracking-[0.1em] leading-none whitespace-nowrap border transition-colors cursor-pointer",
                  selectedCategory === "all"
                    ? "bg-midnight-navy text-warm-ivory border-midnight-navy"
                    : "bg-pure-white text-charcoal border-soft-beige hover:border-midnight-navy"
                )}
              >
                All Items ({MENU_ITEMS.length + 1})
              </button>
              {MENU_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={cn(
                    "inline-flex items-center justify-center h-[38px] px-3.5 text-[0.75rem] font-semibold uppercase tracking-[0.1em] leading-none whitespace-nowrap border transition-colors cursor-pointer",
                    selectedCategory === cat.slug
                      ? "bg-midnight-navy text-warm-ivory border-midnight-navy"
                      : "bg-pure-white text-charcoal border-soft-beige hover:border-midnight-navy"
                  )}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          )}

          {/* Dietary Filter, Code/Dish Search & Print */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {(["all", "veg", "non-veg"] as DietFilter[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setDietFilter(mode)}
                  className={cn(
                    "inline-flex items-center justify-center gap-2 h-[40px] px-3.5 text-[0.75rem] font-semibold uppercase tracking-[0.12em] leading-none whitespace-nowrap border transition-colors cursor-pointer",
                    dietFilter === mode
                      ? "border-champagne-gold bg-pure-white text-midnight-navy"
                      : "border-soft-beige text-muted-grey hover:text-midnight-navy"
                  )}
                >
                  {mode === "veg" && (
                    <span className="w-2.5 h-2.5 rounded-full bg-forest-green" aria-hidden="true" />
                  )}
                  {mode === "non-veg" && (
                    <span className="w-2.5 h-2.5 rounded-full bg-[#8B3A2B]" aria-hidden="true" />
                  )}
                  {mode === "all" ? "All" : mode === "veg" ? "Veg Only" : "Non-Veg"}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2.5 w-full md:w-auto">
              <div className="relative flex-1 md:w-72">
                <Search
                  className="w-4 h-4 text-muted-grey absolute left-3 top-1/2 -translate-y-1/2"
                  strokeWidth={1.7}
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search dish or code (e.g. 7722)…"
                  aria-label="Search menu items or codes"
                  className="w-full h-[40px] pl-9 pr-3 bg-pure-white border border-soft-beige text-[0.9rem] text-charcoal placeholder:text-muted-grey/75 focus:outline-none focus:border-champagne-gold"
                />
              </div>

              <button
                type="button"
                onClick={() => setActiveCardIndex(0)}
                className="inline-flex items-center justify-center gap-2 h-[40px] px-3.5 border border-soft-beige bg-pure-white text-[0.75rem] font-semibold uppercase tracking-[0.1em] leading-none text-midnight-navy hover:border-champagne-gold transition-colors whitespace-nowrap cursor-pointer shrink-0"
              >
                <ImageIcon className="w-4 h-4 text-champagne-gold shrink-0" strokeWidth={1.7} />
                <span className="hidden sm:inline">Menu Cards</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-2 h-[40px] px-3.5 border border-soft-beige bg-pure-white text-[0.75rem] font-semibold uppercase tracking-[0.1em] leading-none text-midnight-navy hover:border-champagne-gold transition-colors whitespace-nowrap cursor-pointer shrink-0"
                aria-label="Print food menu"
              >
                <Printer className="w-4 h-4 text-champagne-gold shrink-0" strokeWidth={1.7} />
                <span className="hidden sm:inline">Print</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Digital Food Menu Content */}
      <div className="editorial-container py-12 md:py-16 space-y-16">
        {/* Featured Seafood Platter Banner */}
        {showPlatter && (
          <section
            aria-label="Cascade Seafood Platter"
            className="bg-midnight-navy text-warm-ivory border border-champagne-gold/35 overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[340px]">
                <Image
                  src={SEAFOOD_PLATTER.image}
                  alt={SEAFOOD_PLATTER.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 type-eyebrow text-champagne-gold">
                      <Sparkles className="w-4 h-4" strokeWidth={1.6} />
                      {SEAFOOD_PLATTER.subtitle}
                    </span>
                    <span className="px-4 py-1.5 bg-champagne-gold text-midnight-navy type-price text-[1.45rem] font-bold">
                      {SEAFOOD_PLATTER.priceLabel}
                    </span>
                  </div>

                  <h2 className="mt-3 type-section text-warm-ivory">
                    {SEAFOOD_PLATTER.name}
                  </h2>
                  <p className="mt-2.5 text-[0.98rem] leading-[1.7] text-warm-ivory/82">
                    {SEAFOOD_PLATTER.description}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-[0.95rem] text-warm-ivory/95">
                    {SEAFOOD_PLATTER.items.map((entry) => (
                      <li key={entry} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-champagne-gold shrink-0 mt-1" strokeWidth={2} />
                        <span>{entry}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-[0.86rem] italic text-champagne-gold/90 pt-4 border-t border-warm-ivory/15">
                  “Aromatic spices with cascade flavour.”
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Menu Category Grids */}
        {grouped.size === 0 && !showPlatter ? (
          <div className="text-center py-20 border border-dashed border-soft-beige bg-pure-white">
            <p className="font-serif text-[1.8rem] text-midnight-navy">
              No menu items match your search.
            </p>
            <p className="mt-2 text-[0.95rem] text-muted-grey">
              Clear your search or choose another category to view all Cascade Island dishes.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setDietFilter("all");
                if (!lockCategory) setSelectedCategory("all");
              }}
              className="mt-6 px-6 py-2.5 text-[0.78rem] font-semibold uppercase tracking-[0.14em] bg-midnight-navy text-warm-ivory cursor-pointer"
            >
              Show Full Menu
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
            {visibleCategories
              .filter((cat) => grouped.has(cat.slug))
              .map((cat) => {
                const items = grouped.get(cat.slug) ?? [];
                return (
                  <section
                    key={cat.id}
                    aria-labelledby={`menu-heading-${cat.slug}`}
                    className="bg-pure-white border border-soft-beige p-6 sm:p-8"
                  >
                    <div className="pb-5 border-b border-midnight-navy/15 flex items-baseline justify-between gap-4">
                      <div>
                        <p className="type-eyebrow text-gold-muted mb-1">{cat.subtitle}</p>
                        <h2
                          id={`menu-heading-${cat.slug}`}
                          className="font-serif text-[1.75rem] font-medium text-midnight-navy leading-tight"
                        >
                          {!lockCategory ? (
                            <Link
                              href={`/menus/${cat.slug}`}
                              className="hover:text-gold-muted transition-colors"
                            >
                              {cat.name}
                            </Link>
                          ) : (
                            cat.name
                          )}
                        </h2>
                      </div>
                      <span className="text-[0.8rem] text-muted-grey whitespace-nowrap">
                        {items.length} {items.length === 1 ? "item" : "items"}
                      </span>
                    </div>

                    <p className="mt-3 text-[0.92rem] leading-[1.65] text-muted-grey">
                      {cat.description}
                    </p>

                    <div className="mt-5 divide-y divide-soft-beige">
                      {items.map((item) => (
                        <article
                          key={item.id}
                          className="py-4 first:pt-2 last:pb-1 flex items-start justify-between gap-4"
                        >
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              {item.itemCode && (
                                <span className="type-price px-2 py-0.5 text-[0.76rem] font-semibold bg-ivory-deep border border-soft-beige text-midnight-navy">
                                  #{item.itemCode}
                                </span>
                              )}
                              <span
                                className={cn(
                                  "w-2.5 h-2.5 rounded-full shrink-0",
                                  item.isVegetarian ? "bg-forest-green" : "bg-[#8B3A2B]"
                                )}
                                title={item.isVegetarian ? "Vegetarian" : "Non-Vegetarian"}
                              />
                              <h3 className="text-[1.06rem] font-semibold text-midnight-navy leading-snug">
                                {item.name}
                              </h3>
                              {item.isSignature && (
                                <span className="text-[0.66rem] font-semibold uppercase tracking-[0.12em] px-2 py-0.5 border border-champagne-gold/70 text-gold-muted bg-warm-ivory">
                                  Popular
                                </span>
                              )}
                            </div>
                            <p className="text-[0.88rem] leading-[1.6] text-muted-grey">
                              {item.description}
                            </p>
                          </div>

                          <div className="text-right shrink-0 pt-0.5">
                            <span className="type-price text-[1.05rem] text-midnight-navy whitespace-nowrap">
                              {item.priceLabel ?? formatInr(item.priceInr)}
                            </span>
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>
                );
              })}
          </div>
        )}

        {/* Original Printed Menu Card Images Section */}
        {!lockCategory && (
          <section className="pt-10 border-t border-soft-beige no-print">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="type-eyebrow text-gold-muted mb-2">Printed Edition</p>
                <h2 className="type-section text-midnight-navy">
                  Original Cascade Island Menu Cards
                </h2>
                <p className="mt-2 text-[0.98rem] text-muted-grey">
                  Click either menu card below to view it full-screen.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {PRINTED_MENU_CARDS.map((card, idx) => (
                <button
                  key={card.src}
                  type="button"
                  onClick={() => setActiveCardIndex(idx)}
                  className="text-left bg-pure-white border border-soft-beige p-3 hover:border-champagne-gold transition-colors cursor-pointer group"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-midnight-navy">
                    <Image
                      src={card.src}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 45vw"
                      className="object-contain group-hover:scale-[1.015] transition-transform duration-500"
                    />
                  </div>
                  <p className="mt-3 px-1 pb-1 font-serif text-[1.2rem] font-medium text-midnight-navy">
                    {card.title}
                  </p>
                </button>
              ))}
            </div>
          </section>
        )}

        <p className="text-[0.88rem] text-muted-grey pt-4 border-t border-soft-beige">
          Note: Outside alcohol and outside food are not permitted at Cascade Island / Cat&apos;s Claw Home Stay. Please quote the 4-digit item code when ordering at our on-site restaurant.
        </p>
      </div>

      {/* Fullscreen Menu Card Lightbox */}
      <AnimatePresence>
        {activeCardIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-navy-deep/95 backdrop-blur-sm flex flex-col p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={PRINTED_MENU_CARDS[activeCardIndex].title}
          >
            <div className="flex items-center justify-between text-warm-ivory mb-4">
              <div className="flex items-center gap-3">
                {PRINTED_MENU_CARDS.map((card, i) => (
                  <button
                    key={card.src}
                    type="button"
                    onClick={() => setActiveCardIndex(i)}
                    className={cn(
                      "px-4 py-1.5 text-[0.76rem] font-semibold uppercase tracking-[0.14em] border cursor-pointer",
                      activeCardIndex === i
                        ? "bg-champagne-gold text-midnight-navy border-champagne-gold"
                        : "border-warm-ivory/35 text-warm-ivory/80 hover:text-warm-ivory"
                    )}
                  >
                    Page {i + 1}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setActiveCardIndex(null)}
                aria-label="Close menu card preview"
                className="p-2 text-warm-ivory hover:text-champagne-gold cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="relative flex-1 min-h-0 max-w-4xl w-full mx-auto">
              <Image
                src={PRINTED_MENU_CARDS[activeCardIndex].src}
                alt={PRINTED_MENU_CARDS[activeCardIndex].alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
