import { FACILITIES } from "@/data/facilities";
import { PageHero } from "@/components/layout/PageHero";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Facilities",
  description:
    "Explore proposed resort amenities and tranquil island spaces designed for rest, dining, and celebration at Cascade Island.",
  image: "/images/property/lagoon-aerial.jpg",
});

export default function FacilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Sanctuary Spaces"
        title={
          <>
            Spaces Conceived for Stillness
          </>
        }
        description="Minimal architectural amenities framed by tropical canopy and calm backwater horizons."
        image="/images/property/lagoon-aerial.jpg"
        imageAlt="Calm emerald Kerala backwaters framed by mangroves at Cascade Island"
      />

      <section className="section-pad surface-paper">
        <div className="editorial-container">
          <DemoNotice
            className="mb-14"
            message="Facility specifications, operating hours, and amenity availability shown below are configurable preview concepts and do not represent confirmed resort facilities."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            {FACILITIES.map((fac, idx) => (
              <Reveal key={fac.id} delay={idx * 0.05} className="flex flex-col border-b border-soft-beige pb-10">
                <EditorialImage
                  src={fac.image}
                  alt={fac.name}
                  aspectClass="aspect-[16/10]"
                />
                <div className="pt-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-4">
                    <p className="type-eyebrow text-gold-muted">{fac.category}</p>
                    <p className="text-[0.76rem] text-muted-grey">{fac.hours}</p>
                  </div>
                  <h2 className="mt-2 type-subheading text-midnight-navy">{fac.name}</h2>
                  <p className="mt-3 text-[0.95rem] leading-[1.82] text-muted-grey">
                    {fac.description}
                  </p>
                  <ul className="mt-5 space-y-2 text-[0.86rem] text-charcoal/80 flex-1">
                    {fac.details.map((d) => (
                      <li key={d} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-champagne-gold mt-2 shrink-0" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 text-[0.72rem] italic text-muted-grey/85">{fac.statusNote}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 text-center">
            <ButtonLink href="/booking" variant="primary">
              Plan Your Escape
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
