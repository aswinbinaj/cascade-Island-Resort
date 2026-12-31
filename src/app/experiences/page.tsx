import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { EXPERIENCES } from "@/data/experiences";
import { PageHero } from "@/components/layout/PageHero";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { Reveal } from "@/components/ui/Reveal";
import { createPageMetadata } from "@/lib/metadata";
import { formatInr } from "@/lib/utils";

export const metadata = createPageMetadata({
  title: "Experiences",
  description:
    "Explore backwater boating, kayaking, and on-site dining at Cat's Claw Home Stay, Cascade Island.",
  image: "/images/property/jetty-sunset.jpg",
});

export default function ExperiencesPage() {
  return (
    <>
      <PageHero
        eyebrow="Curated Island Moments"
        title={
          <>
            Moments That Stay With You
          </>
        }
        description="Unforgettable hours shaped by tranquil waterways, coastal wellness, heirloom music, and lantern-lit evenings."
        image="/images/property/jetty-sunset.jpg"
        imageAlt="Sunlit backwater channel and floating boat jetty at Cascade Island"
      />

      <section className="section-pad surface-paper">
        <div className="editorial-container">
          <DemoNotice
            className="mb-14"
            message="These experiences are demonstration concepts illustrating the spirit of Cascade Island until confirmed by resort operations."
          />

          <div className="space-y-20 md:space-y-24">
            {EXPERIENCES.map((exp, idx) => {
              const reverse = idx % 2 === 1;
              return (
                <article
                  key={exp.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center pb-16 border-b border-soft-beige last:border-b-0 last:pb-0"
                >
                  <Reveal className={reverse ? "lg:col-span-7 lg:order-2" : "lg:col-span-7"}>
                    <Link href={`/experiences/${exp.slug}`} className="block group">
                      <EditorialImage
                        src={exp.heroImage}
                        alt={exp.title}
                        aspectClass="aspect-[4/3]"
                        imageClassName={
                          exp.slug === "backwater-kayaking"
                            ? "object-[center_82%] group-hover:scale-[1.03]"
                            : "group-hover:scale-[1.03]"
                        }
                      />
                    </Link>
                  </Reveal>

                  <Reveal
                    delay={0.08}
                    className={reverse ? "lg:col-span-5 lg:order-1" : "lg:col-span-5"}
                  >
                    <p className="type-eyebrow text-gold-muted mb-3">{exp.category}</p>
                    <h2 className="type-subheading text-midnight-navy">
                      <Link
                        href={`/experiences/${exp.slug}`}
                        className="hover:text-gold-muted transition-colors"
                      >
                        {exp.title}
                      </Link>
                    </h2>
                    <p className="mt-2 inline-flex items-center gap-2 text-[0.8rem] text-muted-grey">
                      <Clock className="w-3.5 h-3.5 text-champagne-gold" strokeWidth={1.6} />
                      {exp.duration} · {exp.bestTime}
                    </p>
                    <p className="mt-5 text-[0.95rem] leading-[1.82] text-muted-grey">
                      {exp.shortDescription}
                    </p>
                    <p className="mt-5 text-[0.88rem] text-muted-grey">
                      {exp.samplePriceInr > 0 ? (
                        <>
                          From{" "}
                          <span className="type-price text-[1.15rem] text-midnight-navy">
                            {formatInr(exp.samplePriceInr)}
                          </span>{" "}
                          <span className="font-sans text-[0.76rem] text-muted-grey">
                            {exp.priceUnit}
                          </span>
                        </>
                      ) : (
                        <span className="font-sans text-[0.88rem] text-midnight-navy font-medium">
                          {exp.priceUnit}
                        </span>
                      )}
                    </p>
                    <div className="mt-6">
                      <Link
                        href={`/experiences/${exp.slug}`}
                        className="link-editorial text-[0.76rem] font-medium uppercase tracking-[0.2em] text-midnight-navy"
                      >
                        Discover Experience
                        <ArrowRight className="w-4 h-4 text-champagne-gold" strokeWidth={1.6} />
                      </Link>
                    </div>
                  </Reveal>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
