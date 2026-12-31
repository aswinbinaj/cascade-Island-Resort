import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { Reveal } from "@/components/ui/Reveal";
import { MENU_CATEGORIES } from "@/data/menus";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Dining",
  description:
    "Discover authentic Kerala coastal cuisine, lantern-lit waterfront dining, and curated seasonal menus at Cascade Island.",
  image: "/images/property/dining-hall.jpg",
});

export default function DiningPage() {
  return (
    <>
      <PageHero
        eyebrow="Culinary Sanctuary"
        title={
          <>
            A Taste of the Island
          </>
        }
        description="Honouring Kerala's heirloom coastal kitchens, gentle wood-smoke, stone-ground spices, and morning lagoon harvests."
        image="/images/property/dining-hall.jpg"
        imageAlt="Panoramic covered dining hall at Cascade Island overlooking the calm backwaters"
      />

      <section className="section-pad surface-paper">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-5 space-y-5">
              <SectionHeading
                eyebrow="The Backwater Pavilion"
                title={
                  <>
                    Rooted in Season &amp; Local Harvest
                  </>
                }
              />
              <p className="text-[1rem] leading-[1.85] text-muted-grey">
                At the heart of Cascade Island sits our open-air waterfront pavilion, conceived around cross-breeze, hand-turned brass, and quiet reflections across the lagoon.
              </p>
              <p className="text-[1rem] leading-[1.85] text-muted-grey">
                Mornings unfold with brass-dripped filter coffee and lacy appam; evenings transition into charred banana-leaf pearl spot, fragrant moilee broths, and warm palm-jaggery desserts crafted with unhurried precision.
              </p>
              <div className="pt-4">
                <ButtonLink href="/menus" variant="primary">
                  Browse Restaurant Menus
                </ButtonLink>
              </div>
              <DemoNotice className="mt-6" />
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <EditorialImage
                src="/images/property/bamboo-pergola.jpg"
                alt="Shaded bamboo and palm garden dining walkway at Cascade Island"
                aspectClass="aspect-[3/4]"
              />
              <div className="space-y-5 sm:pt-10">
                <EditorialImage
                  src="/images/property/courtyard-huts.jpg"
                  alt="Tiled-roof courtyard dining huts framed by palm fronds"
                  aspectClass="aspect-[4/3]"
                />
                <EditorialImage
                  src="/images/cuisine-kerala-feast.jpg"
                  alt="Illustrative Kerala coastal seafood feast"
                  aspectClass="aspect-[4/3]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad bg-pure-white border-t border-soft-beige">
        <div className="editorial-container">
          <SectionHeading
            eyebrow="Curated Menus"
            title={
              <>
                Explore by Service &amp; Course
              </>
            }
            description="Sample digital menu editions designed for relaxed browsing without online ordering or cart clutter."
            className="mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {MENU_CATEGORIES.map((cat, idx) => (
              <Reveal key={cat.id} delay={idx * 0.04} className="group border-b border-soft-beige pb-6">
                <Link href={`/menus/${cat.slug}`} className="block">
                  <EditorialImage
                    src={cat.heroImage}
                    alt={cat.name}
                    aspectClass="aspect-[4/3]"
                    imageClassName="group-hover:scale-[1.035]"
                  />
                  <p className="mt-5 type-eyebrow text-gold-muted">{cat.subtitle}</p>
                  <h3 className="mt-1.5 font-serif text-[1.6rem] text-midnight-navy group-hover:text-gold-muted transition-colors leading-snug">
                    {cat.name}
                  </h3>
                  <p className="mt-1.5 text-[0.78rem] text-muted-grey">{cat.servingHours}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.18em] text-midnight-navy">
                    View Menu
                    <ArrowRight className="w-3.5 h-3.5 text-champagne-gold" strokeWidth={1.6} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
