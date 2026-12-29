"use client";

import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  Clock,
  Maximize2,
  ShieldCheck,
  Users,
  Utensils,
  Waves,
  Wifi,
  Wind,
} from "lucide-react";
import { ACCOMMODATIONS } from "@/data/accommodations";
import { RESORT_INFO } from "@/data/resort";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { formatInr } from "@/lib/utils";

export function AccommodationShowcase() {
  return (
    <section className="section-pad bg-pure-white border-y border-soft-beige">
      <div className="editorial-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Cat's Claw Home Stay"
            title="Comfortable Rooms & Clear Pricing"
            description="3 well-maintained King Size rooms (12 × 12 ft) with AC, Wi-Fi, restaurant access, boating, and kayaking — simple, honest tariffs with no hidden surprises."
          />
          <Link
            href="/stay"
            className="link-editorial text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-midnight-navy shrink-0"
          >
            Full Room Details
            <ArrowRight className="w-4 h-4 text-champagne-gold" strokeWidth={1.6} />
          </Link>
        </div>

        {/* 2 Primary Booking Options: Individual Room vs All 3 Rooms */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {ACCOMMODATIONS.map((room, index) => (
            <Reveal
              key={room.id}
              delay={index * 0.08}
              className="flex flex-col bg-warm-ivory/65 border border-soft-beige overflow-hidden group"
            >
              <Link href={`/stay/${room.slug}`} className="block overflow-hidden">
                <EditorialImage
                  src={room.heroImage}
                  alt={room.name}
                  aspectClass="aspect-[4/3]"
                  imageClassName="object-center group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 48vw"
                />
              </Link>

              <div className="p-7 sm:p-8 flex flex-col flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <p className="type-eyebrow text-gold-muted">{room.category}</p>
                  <p className="text-[0.95rem] text-charcoal whitespace-nowrap">
                    <span className="type-price text-[1.45rem] text-midnight-navy">
                      {formatInr(room.samplePricePerNight)}
                    </span>{" "}
                    <span className="text-[0.82rem] text-muted-grey">/ night + GST</span>
                  </p>
                </div>

                <h3 className="mt-2 type-card text-midnight-navy">
                  <Link href={`/stay/${room.slug}`} className="hover:text-gold-muted transition-colors">
                    {room.name}
                  </Link>
                </h3>

                <p className="mt-3 text-[0.98rem] leading-[1.72] text-muted-grey">
                  {room.shortDescription}
                </p>

                <div className="mt-6 py-4 border-y border-soft-beige grid grid-cols-2 gap-3 text-[0.9rem] text-charcoal">
                  <span className="inline-flex items-center gap-2">
                    <BedDouble className="w-4 h-4 text-champagne-gold shrink-0" strokeWidth={1.7} />
                    King Size Bed
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Maximize2 className="w-4 h-4 text-champagne-gold shrink-0" strokeWidth={1.7} />
                    {room.sizeSqft} sq ft
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Users className="w-4 h-4 text-champagne-gold shrink-0" strokeWidth={1.7} />
                    {index === 0 ? "2 guests standard" : "6 guests standard"}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Clock className="w-4 h-4 text-champagne-gold shrink-0" strokeWidth={1.7} />
                    2 PM in · 12 PM out
                  </span>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
                  <ButtonLink
                    href={`/booking?type=${index === 0 ? "overnight" : "entire-resort"}`}
                    variant="primary"
                    className="w-full sm:w-auto"
                  >
                    Book Now
                  </ButtonLink>
                  <ButtonLink
                    href={`/stay/${room.slug}`}
                    variant="outline-dark"
                    className="w-full sm:w-auto"
                  >
                    View Details
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* High-Readability At-a-Glance Summary Grid (Rates, Amenities, Rules) */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Pricing Card */}
          <div className="bg-warm-ivory border border-soft-beige p-6 sm:p-7">
            <p className="type-eyebrow text-gold-muted mb-4">Complete Price List</p>
            <dl className="space-y-3 text-[0.95rem]">
              <div className="flex justify-between gap-4 pb-2.5 border-b border-soft-beige">
                <dt className="text-muted-grey">Room Price (2 Guests)</dt>
                <dd className="type-price text-midnight-navy">₹2,500 + GST</dd>
              </div>
              <div className="flex justify-between gap-4 pb-2.5 border-b border-soft-beige">
                <dt className="text-muted-grey">Extra Person</dt>
                <dd className="type-price text-midnight-navy">₹600 / night</dd>
              </div>
              <div className="flex justify-between gap-4 pb-2.5 border-b border-soft-beige">
                <dt className="text-muted-grey">Extra Bed</dt>
                <dd className="type-price text-midnight-navy">₹600 / night</dd>
              </div>
              <div className="flex justify-between gap-4 pb-2.5 border-b border-soft-beige">
                <dt className="text-muted-grey">Children Above 5 yrs</dt>
                <dd className="type-price text-midnight-navy">₹600 / night</dd>
              </div>
              <div className="flex justify-between gap-4 pb-2.5 border-b border-soft-beige">
                <dt className="text-muted-grey">Boating (Minimum)</dt>
                <dd className="type-price text-midnight-navy text-right">
                  ₹500 + GST
                  <span className="block text-[0.78rem] font-normal text-muted-grey">
                    +₹100 + GST / extra person
                  </span>
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-grey">Kayaking</dt>
                <dd className="type-price text-midnight-navy">₹200 / person</dd>
              </div>
            </dl>
          </div>

          {/* Amenities Card */}
          <div className="bg-warm-ivory border border-soft-beige p-6 sm:p-7">
            <p className="type-eyebrow text-gold-muted mb-4">Amenities &amp; Services</p>
            <ul className="space-y-4 text-[0.96rem] text-charcoal">
              <li className="flex items-start gap-3">
                <Wind className="w-5 h-5 text-champagne-gold shrink-0 mt-0.5" strokeWidth={1.6} />
                <div>
                  <strong className="font-semibold text-midnight-navy">Air Conditioning (AC)</strong>
                  <p className="text-[0.88rem] text-muted-grey">All 3 King Size rooms air-conditioned.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Wifi className="w-5 h-5 text-champagne-gold shrink-0 mt-0.5" strokeWidth={1.6} />
                <div>
                  <strong className="font-semibold text-midnight-navy">Wi-Fi Access</strong>
                  <p className="text-[0.88rem] text-muted-grey">Complimentary internet across your stay.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Utensils className="w-5 h-5 text-champagne-gold shrink-0 mt-0.5" strokeWidth={1.6} />
                <div>
                  <strong className="font-semibold text-midnight-navy">On-Site Restaurant</strong>
                  <p className="text-[0.88rem] text-muted-grey">Fresh meals served on the property.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Waves className="w-5 h-5 text-champagne-gold shrink-0 mt-0.5" strokeWidth={1.6} />
                <div>
                  <strong className="font-semibold text-midnight-navy">Boating &amp; Kayaking</strong>
                  <p className="text-[0.88rem] text-muted-grey">Calm backwater rides right from our stay.</p>
                </div>
              </li>
            </ul>
          </div>

          {/* House Rules Card */}
          <div className="bg-midnight-navy text-warm-ivory p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <ShieldCheck className="w-4 h-4 text-champagne-gold" strokeWidth={1.7} />
                <p className="type-eyebrow text-champagne-gold">Rules &amp; Policies</p>
              </div>
              <ul className="space-y-3 text-[0.93rem] leading-[1.6] text-warm-ivory/90">
                {RESORT_INFO.rules.map((rule) => (
                  <li key={rule} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-champagne-gold shrink-0 mt-2.5" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/cancellation-policy"
              className="mt-6 inline-flex items-center gap-2 text-[0.76rem] font-semibold uppercase tracking-[0.16em] text-champagne-gold hover:text-warm-ivory transition-colors"
            >
              Read Full Policy
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
