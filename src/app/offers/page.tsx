import { Check } from "lucide-react";
import { OFFER_PACKAGES } from "@/data/packages";
import { PageHero } from "@/components/layout/PageHero";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { ButtonLink } from "@/components/ui/Button";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { Reveal } from "@/components/ui/Reveal";
import { formatInr } from "@/lib/utils";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Offers & Packages",
  description:
    "Explore sample multi-night escapes, day-visit retreats, and exclusive island buyout packages at Cascade Island.",
  image: "/images/property/lagoon-aerial.jpg",
});

export default function OffersPage() {
  return (
    <>
      <PageHero
        eyebrow="Curated Escapes"
        title={
          <>
            Offers &amp; Seasonal Packages
          </>
        }
        description="Thoughtfully composed sample stays, sunlit day visits, and exclusive full-island buyouts."
        image="/images/property/river-palms-view.jpg"
        imageAlt="Scenic view of Cascade Island backwaters and palm-lined riverbanks"
      />

      <section className="section-pad surface-paper">
        <div className="editorial-container">
          <DemoNotice
            className="mb-14"
            message="All package rates, inclusions, and validity notes are configurable demonstration placeholders pending confirmation by Cascade Island."
          />

          <div className="space-y-16">
            {OFFER_PACKAGES.map((pkg, idx) => (
              <Reveal
                key={pkg.id}
                delay={idx * 0.06}
                className="grid grid-cols-1 lg:grid-cols-12 bg-pure-white border border-soft-beige overflow-hidden rounded-[2px]"
              >
                <div className="lg:col-span-5">
                  <EditorialImage
                    src={pkg.image}
                    alt={pkg.title}
                    aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[260px]"
                  />
                </div>
                <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="type-eyebrow text-gold-muted">{pkg.subtitle}</p>
                      <span className="text-[0.74rem] text-muted-grey">{pkg.duration}</span>
                    </div>
                    <h2 className="mt-2 type-subheading text-midnight-navy">{pkg.title}</h2>
                    <p className="mt-3 text-[0.95rem] leading-[1.82] text-muted-grey">
                      {pkg.description}
                    </p>
                    <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[0.86rem] text-charcoal/85">
                      {pkg.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-champagne-gold shrink-0 mt-0.5" strokeWidth={1.6} />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 border-t border-soft-beige flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <p className="text-[0.72rem] uppercase tracking-[0.14em] text-muted-grey">
                        {pkg.priceNote} · {pkg.validity}
                      </p>
                      <p className="type-price text-[1.6rem] text-midnight-navy leading-tight mt-0.5">
                        {formatInr(pkg.samplePriceInr)}
                      </p>
                    </div>
                    <ButtonLink href={`/booking?type=${pkg.bookingType}`} variant="primary">
                      Preview This Package
                    </ButtonLink>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
