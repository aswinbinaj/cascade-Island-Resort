import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EXPERIENCES } from "@/data/experiences";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { FlowParallax } from "@/components/ui/FlowParallax";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function ExperiencesSection() {
  const featured = EXPERIENCES.slice(0, 3);

  return (
    <section className="section-pad bg-forest-green text-warm-ivory overflow-hidden">
      <div className="editorial-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-20">
          <SectionHeading
            theme="dark"
            eyebrow="Island Experiences"
            title="Moments That Stay With You"
            description="Unhurried rituals shaped by Kerala’s backwater tides, coastal botany, and living maritime craft."
          />
          <Link
            href="/experiences"
            className="link-editorial text-[0.73rem] font-semibold uppercase tracking-[0.2em] text-champagne-gold shrink-0"
          >
            All Experiences
            <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
          </Link>
        </div>

        <div className="space-y-16 md:space-y-24">
          {featured.map((exp, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <div
                key={exp.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                <Reveal
                  delay={0.05}
                  subtleScale
                  className={reverse ? "lg:col-span-7 lg:order-2" : "lg:col-span-7"}
                >
                  <FlowParallax offset={14}>
                    <Link href={`/experiences/${exp.slug}`} className="block group">
                      <EditorialImage
                        src={exp.heroImage}
                        alt={exp.title}
                        aspectClass={idx === 1 ? "aspect-[4/3] md:aspect-[5/4]" : "aspect-[16/10]"}
                        imageClassName={
                          exp.slug === "backwater-kayaking"
                            ? "object-[center_82%] group-hover:scale-[1.03]"
                            : "group-hover:scale-[1.03]"
                        }
                        className="bg-forest-deep"
                        sizes="(max-width: 1024px) 100vw, 55vw"
                      />
                    </Link>
                  </FlowParallax>
                </Reveal>

                <Reveal
                  delay={0.12}
                  className={reverse ? "lg:col-span-5 lg:order-1" : "lg:col-span-5"}
                >
                  <p className="font-serif text-[2.2rem] text-champagne-gold/75 leading-none mb-4">
                    0{idx + 1}
                  </p>
                  <p className="type-eyebrow text-warm-ivory/65 mb-3">
                    {exp.category} · {exp.duration}
                  </p>
                  <h3 className="type-subheading text-warm-ivory">{exp.title}</h3>
                  <p className="mt-2.5 text-[0.95rem] font-semibold text-champagne-gold">
                    {exp.subtitle}
                  </p>
                  <p className="mt-4 text-[1rem] leading-[1.78] text-warm-ivory/88">
                    {exp.shortDescription}
                  </p>
                  <div className="mt-8">
                    <Link
                      href={`/experiences/${exp.slug}`}
                      className="link-editorial text-[0.73rem] font-semibold uppercase tracking-[0.2em] text-warm-ivory hover:text-champagne-gold transition-colors"
                    >
                      Explore Experience
                      <ArrowRight className="w-4 h-4 text-champagne-gold" strokeWidth={1.6} />
                    </Link>
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
