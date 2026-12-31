import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { MENU_ITEMS, SEAFOOD_PLATTER } from "@/data/menus";

export function DiningSection() {
  const highlights = [
    {
      id: SEAFOOD_PLATTER.id,
      name: SEAFOOD_PLATTER.name,
      sub: "1 KG live grilled fish, roasts, porotta (7), kappa & salad",
      price: SEAFOOD_PLATTER.priceLabel,
    },
    ...MENU_ITEMS.filter((i) =>
      ["dish-0011", "dish-1133", "dish-2244", "dish-7722"].includes(i.id)
    ).map((i) => ({
      id: i.id,
      name: `${i.itemCode ? `#${i.itemCode} · ` : ""}${i.name}`,
      sub: i.description,
      price: i.priceLabel ?? `₹${i.priceInr}`,
    })),
  ];

  return (
    <section className="section-pad surface-paper overflow-hidden">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Imagery Pair */}
          <div className="lg:col-span-7 space-y-6">
            <Reveal>
              <EditorialImage
                src="/images/property/dining-hall.jpg"
                alt="Panoramic covered dining hall at Cascade Island overlooking the backwaters"
                aspectClass="aspect-[4/3]"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Reveal delay={0.08}>
                <EditorialImage
                  src="/images/property/courtyard-huts.jpg"
                  alt="Tiled-roof courtyard dining huts framed by coconut palm fronds at Cascade Island"
                  aspectClass="aspect-[4/3]"
                  sizes="(max-width: 640px) 100vw, 28vw"
                />
              </Reveal>
              <Reveal delay={0.14}>
                <EditorialImage
                  src="/images/cuisine-kerala-feast.jpg"
                  alt="Illustrative Kerala coastal seafood feast"
                  aspectClass="aspect-[4/3]"
                  sizes="(max-width: 640px) 100vw, 28vw"
                />
              </Reveal>
            </div>
          </div>

          {/* Editorial Dining Copy + Real Signature List */}
          <Reveal delay={0.1} className="lg:col-span-5 lg:pt-2">
            <SectionHeading
              eyebrow="On-Site Restaurant"
              title="A Taste of Cascade Island"
              description="Live-grilled fish, backwater seafood, hearty Kerala meat roasts, traditional meals, fresh juices, and Nature's Drink (Kallu)."
            />

            <div className="mt-8">
              <p className="type-eyebrow text-muted-grey mb-4">
                Signature Dishes &amp; Rates
              </p>
              <div className="divide-y divide-soft-beige border-y border-soft-beige">
                {highlights.map((dish) => (
                  <div key={dish.id} className="py-4 flex items-baseline justify-between gap-4">
                    <div>
                      <h3 className="text-[1.06rem] font-semibold text-midnight-navy leading-snug">
                        {dish.name}
                      </h3>
                      <p className="mt-1 text-[0.86rem] text-muted-grey leading-relaxed">
                        {dish.sub}
                      </p>
                    </div>
                    <span className="type-price text-[1rem] text-midnight-navy shrink-0">
                      {dish.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <ButtonLink href="/menus" variant="primary">
                View Full Food Menu
              </ButtonLink>
              <Link
                href="/dining"
                className="link-editorial text-[0.76rem] font-semibold uppercase tracking-[0.16em] text-midnight-navy"
              >
                Dining Page
                <ArrowRight className="w-4 h-4 text-champagne-gold" strokeWidth={1.6} />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
