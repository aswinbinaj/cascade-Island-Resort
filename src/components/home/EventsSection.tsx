import { EditorialImage } from "@/components/ui/EditorialImage";
import { FlowParallax } from "@/components/ui/FlowParallax";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function EventsSection() {
  return (
    <section className="section-pad bg-midnight-navy text-warm-ivory overflow-hidden">
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal subtleScale className="lg:col-span-6">
            <FlowParallax offset={14}>
              <EditorialImage
                src="/images/property/twilight-heart-view.jpg"
                alt="Illuminated waterfront heart sculpture glowing beside the calm backwaters at twilight"
                aspectClass="aspect-[4/5] max-h-[600px] mx-auto lg:mx-0 lg:max-w-[520px]"
                className="bg-navy-deep"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </FlowParallax>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:pl-6">
            <p className="type-eyebrow text-champagne-gold mb-5">
              Events &amp; Celebrations
            </p>

            <h2 className="type-section text-warm-ivory">
              Gatherings Framed by
              <br />
              Water &amp; Lantern Light
            </h2>

            <p className="mt-6 text-[0.98rem] leading-[1.85] text-warm-ivory/76 max-w-lg">
              From intimate destination weddings under swaying palms to milestone family reunions and private executive retreats, Cascade Island is envisioned as a deeply personal setting for life’s quietest milestones.
            </p>

            <ul className="mt-7 space-y-2.5 text-[0.88rem] text-warm-ivory/80 border-l border-champagne-gold/45 pl-5">
              <li>Intimate waterfront ceremonies &amp; receptions</li>
              <li>Full-island exclusive buyout enquiries</li>
              <li>Bespoke Kerala coastal banquet menus</li>
            </ul>

            <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <ButtonLink href="/events" variant="gold" className="w-full sm:w-auto">
                Plan Your Celebration
              </ButtonLink>
              <ButtonLink href="/booking?type=private-event" variant="outline-light" className="w-full sm:w-auto">
                Event Enquiry
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
