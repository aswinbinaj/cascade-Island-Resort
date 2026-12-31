import { EVENT_OCCASIONS } from "@/data/events";
import { PageHero } from "@/components/layout/PageHero";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EventEnquiryForm } from "@/components/events/EventEnquiryForm";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { Reveal } from "@/components/ui/Reveal";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Events & Celebrations",
  description:
    "Host intimate weddings, milestone gatherings, and private executive retreats framed by calm Kerala backwaters at Cascade Island.",
  image: "/images/property/twilight-heart-view.jpg",
});

export default function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Private Gatherings"
        title={
          <>
            Celebrations Framed by Water &amp; Light
          </>
        }
        description="An intimate island setting imagined for destination weddings, milestone dinners, and unhurried leadership retreats."
        image="/images/property/river-palms-view.jpg"
        imageAlt="Scenic Kerala backwater river and palm-lined grounds at Cascade Island"
      />

      <section className="section-pad surface-paper">
        <div className="editorial-container">
          <DemoNotice
            className="mb-14"
            message="Event capacities, venues, and bespoke planning details shown below are sample demonstration concepts pending confirmation."
          />

          <div className="space-y-20 md:space-y-24">
            {EVENT_OCCASIONS.map((ev, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <div
                  key={ev.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
                >
                  <Reveal className={reverse ? "lg:col-span-7 lg:order-2" : "lg:col-span-7"}>
                    <EditorialImage
                      src={ev.image}
                      alt={ev.title}
                      aspectClass="aspect-[16/10]"
                    />
                  </Reveal>
                  <Reveal
                    delay={0.08}
                    className={reverse ? "lg:col-span-5 lg:order-1" : "lg:col-span-5"}
                  >
                    <p className="type-eyebrow text-gold-muted mb-2">{ev.guestRange}</p>
                    <h2 className="type-subheading text-midnight-navy">{ev.title}</h2>
                    <p className="mt-4 text-[0.95rem] leading-[1.82] text-muted-grey">
                      {ev.description}
                    </p>
                    <ul className="mt-6 space-y-2.5 text-[0.88rem] text-charcoal/85">
                      {ev.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-champagne-gold mt-2 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-pad bg-ivory-deep/65 border-t border-soft-beige">
        <div className="editorial-container max-w-4xl">
          <SectionHeading
            align="center"
            eyebrow="Begin Planning"
            title={
              <>
                Share Your Celebration
              </>
            }
            description="Complete this demonstration enquiry form to preview how private event requests are received by the island team."
            className="mb-12"
          />
          <EventEnquiryForm />
        </div>
      </section>
    </>
  );
}
