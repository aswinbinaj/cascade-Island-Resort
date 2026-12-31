import { PageHero } from "@/components/layout/PageHero";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { TERMS_AND_CONDITIONS } from "@/data/policies";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Terms & Conditions",
  description: "Terms governing the Cascade Island preview website and sample hospitality content.",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="Preview terms clarifying illustrative content, placeholder photography, and non-transactional functionality."
        image="/images/property/lagoon-aerial.jpg"
        imageAlt="Cascade Island tranquil water view"
        compact
      />
      <section className="section-pad surface-paper">
        <div className="editorial-container max-w-3xl space-y-10">
          <DemoNotice />
          {TERMS_AND_CONDITIONS.map((section) => (
            <article key={section.id} className="space-y-4">
              <h2 className="font-serif text-[1.85rem] text-midnight-navy leading-snug">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, i) => (
                <p key={i} className="text-[0.96rem] leading-[1.85] text-muted-grey">
                  {p}
                </p>
              ))}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
