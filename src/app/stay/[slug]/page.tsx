import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { ACCOMMODATIONS, getAccommodationBySlug } from "@/data/accommodations";
import { PageHero } from "@/components/layout/PageHero";
import { VillaGallery } from "@/components/stay/VillaGallery";
import { StayDetailStickyBar } from "@/components/stay/StayDetailStickyBar";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { RESORT_RULES } from "@/data/booking";
import { createPageMetadata } from "@/lib/metadata";
import { formatInr } from "@/lib/utils";

export function generateStaticParams() {
  return ACCOMMODATIONS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const accommodation = getAccommodationBySlug(slug);
  if (!accommodation) return { title: "Accommodation Not Found" };
  return createPageMetadata({
    title: accommodation.name,
    description: accommodation.shortDescription,
    image: accommodation.heroImage,
  });
}

export default async function StayDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const accommodation = getAccommodationBySlug(slug);
  if (!accommodation) notFound();

  const related = ACCOMMODATIONS.filter((a) => a.id !== accommodation.id).slice(0, 2);

  return (
    <div className="pb-20 lg:pb-0">
      <PageHero
        eyebrow={accommodation.category}
        title={accommodation.name}
        description={accommodation.tagline}
        image={accommodation.heroImage}
        imageAlt={accommodation.name}
        align="left"
      >
        <Link
          href="/stay"
          className="inline-flex items-center gap-2 text-[0.74rem] uppercase tracking-[0.2em] text-warm-ivory/80 hover:text-champagne-gold transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.6} />
          Back to Accommodation
        </Link>
      </PageHero>

      <section className="section-pad surface-paper">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Main Editorial Column */}
            <div className="lg:col-span-8 space-y-12">
              <div className="space-y-5">
                <p className="type-eyebrow text-gold-muted">Overview</p>
                {accommodation.fullDescription.map((para, i) => (
                  <p key={i} className="text-[1rem] leading-[1.85] text-muted-grey">
                    {para}
                  </p>
                ))}
              </div>

              {/* Specifications strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-7 border-y border-soft-beige">
                <div>
                  <p className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-muted-grey">
                    Room Size
                  </p>
                  <p className="mt-1 font-serif text-[1.45rem] font-medium text-midnight-navy">
                    {accommodation.sizeSqft} sq ft
                  </p>
                </div>
                <div>
                  <p className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-muted-grey">
                    Standard Guests
                  </p>
                  <p className="mt-1 font-serif text-[1.45rem] font-medium text-midnight-navy">
                    {accommodation.slug === "full-home-stay" ? "6 Guests" : "2 / Room"}
                  </p>
                </div>
                <div>
                  <p className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-muted-grey">
                    Check-in
                  </p>
                  <p className="mt-1 font-serif text-[1.35rem] font-medium text-midnight-navy">
                    {accommodation.checkInTime}
                  </p>
                </div>
                <div>
                  <p className="text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-muted-grey">
                    Check-out
                  </p>
                  <p className="mt-1 font-serif text-[1.35rem] font-medium text-midnight-navy">
                    {accommodation.checkOutTime}
                  </p>
                </div>
              </div>

              {/* Gallery */}
              <div>
                <p className="type-eyebrow text-gold-muted mb-5">Gallery</p>
                <VillaGallery title={accommodation.name} images={accommodation.gallery} />
              </div>

              {/* Highlights & Amenities */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-4">
                <div>
                  <p className="type-eyebrow text-gold-muted mb-4">Signature Highlights</p>
                  <ul className="space-y-3">
                    {accommodation.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3 text-[0.94rem] text-charcoal/85">
                        <span className="w-1.5 h-1.5 rounded-full bg-champagne-gold mt-2 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="type-eyebrow text-gold-muted mb-4">Sample In-Villa Amenities</p>
                  <ul className="space-y-2.5">
                    {accommodation.amenities.map((a) => (
                      <li key={a} className="flex items-start gap-2.5 text-[0.9rem] text-muted-grey">
                        <Check className="w-4 h-4 text-champagne-gold shrink-0 mt-0.5" strokeWidth={1.6} />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-6 sm:p-7 bg-pure-white border border-soft-beige space-y-4">
                <p className="type-eyebrow text-gold-muted">Resort Rules &amp; Policies</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[0.92rem]">
                  {RESORT_RULES.map((r) => (
                    <div key={r.title} className="pb-3 border-b border-soft-beige/80 last:border-b-0">
                      <p className="font-semibold text-midnight-navy">{r.title}</p>
                      <p className="mt-1 text-muted-grey">{r.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sticky Booking Column */}
            <div className="lg:col-span-4">
              <StayDetailStickyBar accommodation={accommodation} />
            </div>
          </div>
        </div>
      </section>

      {/* Related Accommodations */}
      <section className="section-pad bg-pure-white border-t border-soft-beige">
        <div className="editorial-container">
          <p className="type-eyebrow text-gold-muted mb-3">Continue Exploring</p>
          <h2 className="type-section text-midnight-navy mb-12">
            Other Booking Options
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {related.map((item) => (
              <Link key={item.id} href={`/stay/${item.slug}`} className="group block">
                <EditorialImage
                  src={item.heroImage}
                  alt={item.name}
                  aspectClass="aspect-[16/10]"
                  imageClassName="group-hover:scale-[1.03]"
                />
                <div className="pt-5 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="type-eyebrow text-gold-muted">{item.category}</p>
                    <h3 className="mt-1.5 font-serif text-[1.6rem] font-medium text-midnight-navy group-hover:text-gold-muted transition-colors">
                      {item.name}
                    </h3>
                  </div>
                  <span className="type-price text-[1.25rem] text-midnight-navy shrink-0">
                    {formatInr(item.samplePricePerNight)} + GST
                  </span>
                </div>
                <span className="mt-3 inline-flex items-center gap-2 text-[0.74rem] uppercase tracking-[0.18em] text-midnight-navy">
                  Explore
                  <ArrowRight className="w-3.5 h-3.5 text-champagne-gold" strokeWidth={1.6} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
