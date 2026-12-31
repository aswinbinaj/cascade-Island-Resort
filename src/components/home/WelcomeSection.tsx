import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { FlowParallax } from "@/components/ui/FlowParallax";
import { Reveal } from "@/components/ui/Reveal";

export function WelcomeSection() {
  return (
    <section className="section-pad surface-paper overflow-hidden">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-20 items-center">
          {/* Asymmetrical Editorial Text */}
          <Reveal className="lg:col-span-5 order-2 lg:order-1">
            <p className="type-eyebrow text-gold-muted mb-5">Cat&apos;s Claw Home Stay</p>

            <h2 className="type-section text-midnight-navy">
              An Island Apart.
              <br />
              A World of Your Own.
            </h2>

            <p className="mt-6 text-[1.03rem] leading-[1.78] text-charcoal/85">
              Set beside Kerala&apos;s quiet backwaters, <strong>Cat&apos;s Claw Home Stay</strong> at Cascade Island offers just <strong>3 well-maintained King Size AC rooms</strong> — giving every guest calm privacy, clean comfort, and direct access to boating, kayaking, and our on-site restaurant.
            </p>

            <p className="mt-4 text-[0.98rem] leading-[1.78] text-muted-grey">
              Check-in begins at 2:00 PM and check-out is at 12:00 PM, with no minimum or maximum stay duration. Valid Aadhaar or Passport ID is required upon arrival.
            </p>

            <div className="mt-9 pt-7 border-t border-soft-beige grid grid-cols-3 gap-5">
              <div>
                <p className="font-serif text-[2rem] md:text-[2.25rem] font-medium text-midnight-navy leading-none">
                  3
                </p>
                <p className="mt-2 text-[0.74rem] font-semibold uppercase tracking-[0.12em] text-muted-grey">
                  Total Rooms
                </p>
              </div>
              <div>
                <p className="font-serif text-[2rem] md:text-[2.25rem] font-medium text-midnight-navy leading-none">
                  12×12
                </p>
                <p className="mt-2 text-[0.74rem] font-semibold uppercase tracking-[0.12em] text-muted-grey">
                  Feet · King
                </p>
              </div>
              <div>
                <p className="type-price text-[1.5rem] md:text-[1.7rem] text-midnight-navy leading-none">
                  ₹2,500
                </p>
                <p className="mt-2 text-[0.74rem] font-semibold uppercase tracking-[0.12em] text-muted-grey">
                  + GST / Night
                </p>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link
                href="/stay"
                className="link-editorial text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-midnight-navy"
              >
                Room Details &amp; Rules
                <ArrowRight className="w-4 h-4 text-champagne-gold" strokeWidth={1.6} />
              </Link>
              <Link
                href="/booking"
                className="link-editorial text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-forest-green"
              >
                Book Now
                <ArrowRight className="w-4 h-4 text-champagne-gold" strokeWidth={1.6} />
              </Link>
            </div>
          </Reveal>

          {/* Asymmetrical Layered Photography */}
          <div className="lg:col-span-7 order-1 lg:order-2 relative">
            <Reveal delay={0.1} subtleScale className="relative lg:pl-12">
              <FlowParallax offset={14}>
                <EditorialImage
                  src="/images/property/bamboo-pergola.jpg"
                  alt="Shaded bamboo and palm garden pergola walkway at Cascade Island"
                  aspectClass="aspect-[4/5] sm:aspect-[5/6] lg:aspect-[4/5] max-h-[660px]"
                  className="w-full lg:w-[86%] ml-auto"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                />
              </FlowParallax>
              <FlowParallax
                offset={-20}
                className="hidden md:block absolute left-0 -bottom-8 w-[38%] max-w-[250px]"
              >
                <div className="p-2.5 bg-warm-ivory border border-soft-beige">
                  <EditorialImage
                    src="/images/property/laterite-archway.jpg"
                    alt="Laterite-stone and clay-tile Kerala entrance archway at Cascade Island"
                    aspectClass="aspect-[3/4]"
                    sizes="250px"
                  />
                </div>
              </FlowParallax>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
