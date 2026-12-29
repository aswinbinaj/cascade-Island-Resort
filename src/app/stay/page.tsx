import Link from "next/link";
import { ArrowRight, BedDouble, Clock, Maximize2, ShieldCheck, Users } from "lucide-react";
import { ACCOMMODATIONS } from "@/data/accommodations";
import { RESORT_RULES } from "@/data/booking";
import { PageHero } from "@/components/layout/PageHero";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { formatInr } from "@/lib/utils";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Cat's Claw Home Stay — Rooms & Rates",
  description:
    "3 well-maintained King Size AC rooms (12 × 12 ft) at ₹2,500/night + GST. Extra person/bed ₹600, boating ₹500 + GST min, kayaking ₹200.",
  image: "/images/rooms/room-blue-king-ac.jpg",
});

export default function StayPage() {
  return (
    <>
      <PageHero
        eyebrow="Cat's Claw Home Stay"
        title="3 Well-Maintained Rooms"
        description="King Size 12 × 12 ft AC rooms with Wi-Fi, attached modern bathrooms, on-site restaurant, boating, and kayaking — ₹2,500 per night + GST."
        image="/images/rooms/room-blue-king-ac.jpg"
        imageAlt="Cat's Claw Home Stay King Size AC bedroom interior"
      />

      <section className="section-pad surface-paper">
        <div className="editorial-container space-y-16">
          {/* Quick Readable Rate Table */}
          <div className="bg-pure-white border border-soft-beige p-6 sm:p-9">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-soft-beige">
              <div>
                <p className="type-eyebrow text-gold-muted mb-2">Transparent Tariff Sheet</p>
                <h2 className="type-subheading text-midnight-navy">
                  Room &amp; Activity Pricing
                </h2>
              </div>
              <ButtonLink href="/booking" variant="primary">
                Book Your Room
              </ButtonLink>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-5 text-[0.98rem]">
              <div className="pb-4 border-b border-soft-beige">
                <p className="text-muted-grey text-[0.86rem] uppercase tracking-[0.12em] font-semibold">
                  Room Price (2 Guests)
                </p>
                <p className="type-price text-[1.45rem] text-midnight-navy mt-1">
                  ₹2,500 <span className="text-[0.92rem] font-normal text-muted-grey">/ night + GST</span>
                </p>
              </div>
              <div className="pb-4 border-b border-soft-beige">
                <p className="text-muted-grey text-[0.86rem] uppercase tracking-[0.12em] font-semibold">
                  Extra Person / Extra Bed
                </p>
                <p className="type-price text-[1.45rem] text-midnight-navy mt-1">
                  ₹600 <span className="text-[0.92rem] font-normal text-muted-grey">each / night</span>
                </p>
              </div>
              <div className="pb-4 border-b border-soft-beige">
                <p className="text-muted-grey text-[0.86rem] uppercase tracking-[0.12em] font-semibold">
                  Children Above 5 Years
                </p>
                <p className="type-price text-[1.45rem] text-midnight-navy mt-1">
                  ₹600 <span className="text-[0.92rem] font-normal text-muted-grey">(≤5 yrs: Free)</span>
                </p>
              </div>
              <div className="pb-4 border-b border-soft-beige">
                <p className="text-muted-grey text-[0.86rem] uppercase tracking-[0.12em] font-semibold">
                  Boating (Minimum)
                </p>
                <p className="type-price text-[1.45rem] text-midnight-navy mt-1">
                  ₹500 + GST{" "}
                  <span className="text-[0.88rem] font-normal text-muted-grey">
                    (+₹100 + GST / extra person)
                  </span>
                </p>
              </div>
              <div className="pb-4 border-b border-soft-beige">
                <p className="text-muted-grey text-[0.86rem] uppercase tracking-[0.12em] font-semibold">
                  Kayaking
                </p>
                <p className="type-price text-[1.45rem] text-midnight-navy mt-1">
                  ₹200 <span className="text-[0.92rem] font-normal text-muted-grey">/ person</span>
                </p>
              </div>
              <div className="pb-4 border-b border-soft-beige">
                <p className="text-muted-grey text-[0.86rem] uppercase tracking-[0.12em] font-semibold">
                  Stay Duration &amp; Payment
                </p>
                <p className="text-[1rem] font-semibold text-midnight-navy mt-1.5">
                  No Min / Max Stay · Advance Payment Required
                </p>
              </div>
            </div>
          </div>

          {/* Room Cards */}
          <div className="space-y-20">
            {ACCOMMODATIONS.map((room, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <article
                  key={room.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center pb-16 border-b border-soft-beige last:border-b-0 last:pb-0"
                >
                  <Reveal
                    className={reverse ? "lg:col-span-7 lg:order-2" : "lg:col-span-7"}
                  >
                    <Link href={`/stay/${room.slug}`} className="block group">
                      <EditorialImage
                        src={room.heroImage}
                        alt={room.name}
                        aspectClass="aspect-[4/3]"
                        imageClassName="object-center group-hover:scale-[1.03]"
                        sizes="(max-width: 1024px) 100vw, 56vw"
                      />
                    </Link>
                  </Reveal>

                  <Reveal
                    delay={0.08}
                    className={reverse ? "lg:col-span-5 lg:order-1" : "lg:col-span-5"}
                  >
                    <p className="type-eyebrow text-gold-muted mb-2.5">{room.category}</p>
                    <h2 className="type-subheading text-midnight-navy">
                      <Link
                        href={`/stay/${room.slug}`}
                        className="hover:text-gold-muted transition-colors"
                      >
                        {room.name}
                      </Link>
                    </h2>
                    <p className="mt-4 text-[1rem] leading-[1.78] text-muted-grey">
                      {room.shortDescription}
                    </p>

                    <div className="mt-6 py-4 border-y border-soft-beige grid grid-cols-1 sm:grid-cols-2 gap-3 text-[0.92rem] text-charcoal">
                      <span className="inline-flex items-center gap-2">
                        <BedDouble className="w-4 h-4 text-champagne-gold shrink-0" strokeWidth={1.7} />
                        {room.bedType}
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <Maximize2 className="w-4 h-4 text-champagne-gold shrink-0" strokeWidth={1.7} />
                        {room.sizeSqft} sq ft ({room.sizeSqm} sq m)
                      </span>
                      <span className="inline-flex items-center gap-2 sm:col-span-2">
                        <Clock className="w-4 h-4 text-champagne-gold shrink-0" strokeWidth={1.7} />
                        Check-in: {room.checkInTime} · Check-out: {room.checkOutTime}
                      </span>
                    </div>

                    <div className="mt-6">
                      <p className="text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-muted-grey">
                        Base Rate
                      </p>
                      <p className="type-price text-[1.9rem] text-midnight-navy leading-tight mt-0.5">
                        {formatInr(room.samplePricePerNight)}{" "}
                        <span className="text-[0.9rem] font-normal text-muted-grey">
                          / night + GST
                        </span>
                      </p>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <ButtonLink
                        href={`/booking?type=${idx === 0 ? "overnight" : "entire-resort"}`}
                        variant="primary"
                      >
                        Book Now
                      </ButtonLink>
                      <Link
                        href={`/stay/${room.slug}`}
                        className="link-editorial text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-midnight-navy"
                      >
                        View Full Details
                        <ArrowRight className="w-4 h-4 text-champagne-gold" strokeWidth={1.6} />
                      </Link>
                    </div>
                  </Reveal>
                </article>
              );
            })}
          </div>

          {/* Resort Rules & Policies */}
          <div className="bg-pure-white border border-soft-beige p-7 sm:p-10">
            <div className="flex items-center gap-2.5 mb-6">
              <ShieldCheck className="w-5 h-5 text-champagne-gold" strokeWidth={1.7} />
              <h2 className="type-subheading text-midnight-navy">
                Resort Rules &amp; Policies
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {RESORT_RULES.map((rule) => (
                <div key={rule.title} className="p-5 bg-warm-ivory/75 border border-soft-beige">
                  <h3 className="font-semibold text-[1rem] text-midnight-navy">{rule.title}</h3>
                  <p className="mt-2 text-[0.92rem] leading-[1.68] text-muted-grey">
                    {rule.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
