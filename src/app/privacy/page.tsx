import { PageHero } from "@/components/layout/PageHero";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { PRIVACY_POLICY } from "@/data/policies";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description: "Privacy notice for the Cascade Island frontend demonstration website.",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal & Privacy"
        title="Privacy Policy"
        description="How this demonstration website handles local browser preferences and session form previews."
        image="/images/property/lagoon-aerial.jpg"
        imageAlt="Cascade Island tranquil water view"
        compact
      />
      <section className="section-pad surface-paper">
        <div className="editorial-container max-w-3xl space-y-10">
          <DemoNotice />
          {PRIVACY_POLICY.map((section) => (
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
