import { PageHero } from "@/components/layout/PageHero";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { CANCELLATION_POLICY } from "@/data/policies";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Booking & Cancellation Policy",
  description: "Illustrative booking, rescheduling, and cancellation policy preview for Cascade Island.",
});

export default function CancellationPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Reservations Framework"
        title="Booking & Cancellation Policy"
        description="Illustrative modification and cancellation terms pending confirmation before live launch."
        image="/images/property/lagoon-aerial.jpg"
        imageAlt="Cascade Island tranquil water view"
        compact
      />
      <section className="section-pad surface-paper">
        <div className="editorial-container max-w-3xl space-y-10">
          <DemoNotice />
          {CANCELLATION_POLICY.map((section) => (
            <article key={section.id} className="space-y-4">
              <h2 className="font-serif text-[1.85rem] text-midnight-navy leading-snug">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, i) => (
                <p key={i} className="text-[0.96rem] leading-[1.85] text-muted-grey">
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-2.5 pt-2 pl-5 list-disc text-[0.95rem] leading-[1.8] text-muted-grey">
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
