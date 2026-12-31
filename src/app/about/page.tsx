import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "About the Island",
  description:
    "Explore the philosophy, Kerala architectural heritage, and natural serenity that shape Cascade Island.",
  image: "/images/property/river-palms-view.jpg",
});

const PILLARS = [
  {
    number: "01",
    title: "Quiet Water Geography",
    description:
      "Surrounded entirely by serene Kerala backwaters, the island is designed around calm arrival by boat, shifting morning mists, and uninterrupted water reflections from dawn to dusk.",
  },
  {
    number: "02",
    title: "Kerala Vernacular Craft",
    description:
      "Sloping clay-tile roofs, dark carved teak columns, natural laterite stone, and cool lime-plaster interiors celebrate timeless regional craftsmanship without theatrical excess.",
  },
  {
    number: "03",
    title: "Unhurried Hospitality",
    description:
      "True luxury is felt in silence, attentive grace, and unhurried pace — from morning verandah coffee and gentle canal drifting to brass-lit evenings under the palms.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="The Sanctuary"
        title={
          <>
            Where Water Dictates the Rhythm
          </>
        }
        description="Cascade Island is envisioned as an intimate Kerala-inspired retreat shaped by natural light, heritage timber, and restorative stillness."
        image="/images/property/river-palms-view.jpg"
        imageAlt="Palm-framed elevated view over the winding Kerala backwaters at Cascade Island"
      />

      <section className="section-pad surface-paper">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow="Our Story"
                title={
                  <>
                    Rooted in Kerala. Built for Stillness.
                  </>
                }
              />
              <p className="text-[1rem] leading-[1.85] text-muted-grey">
                Conceived far from hurried resorts and noisy shorelines, Cascade Island draws inspiration from the quiet dignity of traditional Malabar riverfront estates — places where architecture steps lightly beside the tide and nature leads every view.
              </p>
              <p className="text-[1rem] leading-[1.85] text-muted-grey">
                Every pathway, pavilion, and garden court is imagined to slow the pulse: swaying coconut palms above, mirror-smooth lagoons at the edge, and warm coastal hospitality felt effortlessly throughout the day.
              </p>
              <DemoNotice className="mt-6" />
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <EditorialImage
                src="/images/property/waterfront-gate.jpg"
                alt="Rustic laterite-stone and tiled Kerala gateway framing the calm backwaters at Cascade Island"
                aspectClass="aspect-[3/4] max-h-[560px]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad bg-midnight-navy text-warm-ivory">
        <div className="editorial-container">
          <SectionHeading
            theme="dark"
            eyebrow="Design Ethos"
            title={
              <>
                Three Quiet Foundations
              </>
            }
            className="mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 border-t border-warm-ivory/15 pt-12">
            {PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.number} delay={idx * 0.08}>
                <p className="font-serif text-[2.4rem] text-champagne-gold/85 leading-none mb-5">
                  {pillar.number}
                </p>
                <h3 className="font-serif text-[1.8rem] text-warm-ivory leading-snug">
                  {pillar.title}
                </h3>
                <p className="mt-4 text-[0.94rem] leading-[1.82] text-warm-ivory/74">
                  {pillar.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-pure-white">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-7">
              <EditorialImage
                src="/images/property/fishing-net-dusk.jpg"
                alt="Traditional Chinese fishing net suspended above reflective Kerala backwaters at Cascade Island"
                aspectClass="aspect-[16/10]"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <p className="type-eyebrow text-gold-muted mb-4">Responsible Stewardship</p>
              <h2 className="type-section text-midnight-navy">
                Light Footprints on Living Water
              </h2>
              <p className="mt-5 text-[0.96rem] leading-[1.82] text-muted-grey">
                Our design direction prioritizes native coastal planting, passive cross-ventilation beneath deep overhanging eaves, rainwater collection concepts, and quiet low-wake water travel that respects surrounding backwater ecosystems.
              </p>
              <div className="mt-8 flex flex-wrap gap-5 items-center">
                <ButtonLink href="/stay" variant="primary">
                  Explore Accommodation
                </ButtonLink>
                <Link
                  href="/experiences"
                  className="link-editorial text-[0.76rem] font-medium uppercase tracking-[0.18em] text-midnight-navy"
                >
                  Island Experiences
                  <ArrowRight className="w-4 h-4 text-champagne-gold" strokeWidth={1.6} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
