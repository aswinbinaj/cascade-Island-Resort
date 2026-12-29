import { PageHero } from "@/components/layout/PageHero";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { ButtonLink } from "@/components/ui/Button";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Cat's Claw Home Stay rooms, rates, boating, kayaking, rules, and booking details.",
  image: "/images/rooms/room-blue-king-ac.jpg",
});

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Guest Guidance"
        title={
          <>
            Frequently Asked Questions
          </>
        }
        description="Helpful notes on Cat's Claw Home Stay rooms, rates, boating, kayaking, rules, and booking details."
        image="/images/rooms/room-blue-king-ac.jpg"
        imageAlt="King Size AC bedroom at Cat's Claw Home Stay"
        compact
      />

      <section className="section-pad surface-paper">
        <div className="editorial-container max-w-4xl">
          <FaqAccordion />

          <div className="mt-14 p-8 sm:p-10 bg-pure-white border border-soft-beige text-center rounded-[2px]">
            <p className="type-eyebrow text-gold-muted mb-2">Further Assistance</p>
            <h3 className="font-serif text-[1.9rem] text-midnight-navy">
              Have Another Question?
            </h3>
            <p className="mt-2 text-[0.92rem] text-muted-grey max-w-md mx-auto">
              Explore our concierge contact preview or initiate a sample reservation journey.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <ButtonLink href="/contact" variant="primary">
                Contact Desk
              </ButtonLink>
              <ButtonLink href="/booking" variant="outline-dark">
                Booking Preview
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
