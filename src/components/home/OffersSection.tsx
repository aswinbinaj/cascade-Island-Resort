import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { OFFER_PACKAGES } from "@/data/packages";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { formatInr } from "@/lib/utils";

export function OffersSection() {
  const featured = OFFER_PACKAGES.filter((p) => p.featured).slice(0, 3);

  return (
    <section className="section-pad bg-pure-white border-t border-soft-beige/80">
      <div className="editorial-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <SectionHeading
            eyebrow="Stay & Activities"
            title="Packages & Tariff Options"
            description="Individual King Size rooms, full 3-room home stay bookings, and backwater boating & kayaking."
          />
          <Link
            href="/offers"
            className="link-editorial text-[0.76rem] font-medium uppercase tracking-[0.2em] text-midnight-navy shrink-0"
          >
            All Packages
            <ArrowRight className="w-4 h-4 text-champagne-gold" strokeWidth={1.6} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {featured.map((pkg, idx) => (
            <Reveal
              key={pkg.id}
              delay={idx * 0.08}
              className="flex flex-col border-b border-soft-beige pb-8 group"
            >
              <EditorialImage
                src={pkg.image}
                alt={pkg.title}
                aspectClass="aspect-[4/3]"
                imageClassName="group-hover:scale-[1.03]"
                sizes="(max-width: 768px) 100vw, 32vw"
              />
              <div className="pt-6 flex-1 flex flex-col">
                <p className="type-eyebrow text-gold-muted">{pkg.subtitle}</p>
                <h3 className="mt-2 type-card text-midnight-navy">{pkg.title}</h3>
                <p className="mt-3 text-[0.92rem] leading-[1.78] text-muted-grey flex-1">
                  {pkg.description}
                </p>
                <div className="mt-6 pt-5 border-t border-soft-beige/80 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[0.7rem] uppercase tracking-[0.14em] text-muted-grey">
                      {pkg.priceNote}
                    </p>
                    <p className="type-price text-[1.28rem] text-midnight-navy leading-tight mt-0.5">
                      {formatInr(pkg.samplePriceInr)}
                    </p>
                  </div>
                  <ButtonLink
                    href={`/booking?type=${pkg.bookingType}`}
                    variant="outline-dark"
                    className="shrink-0"
                  >
                    Book
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
