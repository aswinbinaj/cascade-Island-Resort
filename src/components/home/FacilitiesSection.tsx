import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FACILITIES } from "@/data/facilities";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function FacilitiesSection() {
  const highlighted = FACILITIES.slice(0, 4);

  return (
    <section className="section-pad bg-pure-white border-t border-soft-beige/80">
      <div className="editorial-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-16">
          <SectionHeading
            eyebrow="Sanctuary Spaces"
            title="Designed for Unhurried Rest"
            description="Open-air pavilions and calm waterside spaces conceived to frame water, timber, and tropical light."
          />
          <Link
            href="/facilities"
            className="link-editorial text-[0.76rem] font-medium uppercase tracking-[0.2em] text-midnight-navy shrink-0"
          >
            Explore Facilities
            <ArrowRight className="w-4 h-4 text-champagne-gold" strokeWidth={1.6} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7 lg:gap-8">
          {highlighted.map((fac, idx) => (
            <Reveal key={fac.id} delay={idx * 0.06} className="group flex flex-col">
              <EditorialImage
                src={fac.image}
                alt={fac.name}
                aspectClass="aspect-[3/4]"
                imageClassName="group-hover:scale-[1.035]"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 24vw"
              />
              <div className="pt-5">
                <p className="type-eyebrow text-gold-muted">{fac.category}</p>
                <h3 className="mt-2 font-serif text-[1.55rem] text-midnight-navy leading-snug">
                  {fac.name}
                </h3>
                <p className="mt-2 text-[0.88rem] leading-[1.72] text-muted-grey">
                  {fac.description}
                </p>
                <p className="mt-3 text-[0.74rem] text-muted-grey/80">{fac.hours}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
