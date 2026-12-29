import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Clock, Sun } from "lucide-react";
import { EXPERIENCES, getExperienceBySlug } from "@/data/experiences";
import { PageHero } from "@/components/layout/PageHero";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { ButtonLink } from "@/components/ui/Button";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { createPageMetadata } from "@/lib/metadata";
import { formatInr } from "@/lib/utils";

export function generateStaticParams() {
  return EXPERIENCES.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const exp = getExperienceBySlug(slug);
  if (!exp) return { title: "Experience Not Found" };
  return createPageMetadata({
    title: exp.title,
    description: exp.shortDescription,
    image: exp.heroImage,
  });
}

export default async function ExperienceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exp = getExperienceBySlug(slug);
  if (!exp) notFound();

  const others = EXPERIENCES.filter((e) => e.id !== exp.id).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={exp.category}
        title={exp.title}
        description={exp.subtitle}
        image={exp.heroImage}
        imageAlt={exp.title}
        align="left"
      >
        <Link
          href="/experiences"
          className="inline-flex items-center gap-2 text-[0.74rem] uppercase tracking-[0.2em] text-warm-ivory/85 hover:text-champagne-gold transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.6} />
          Back to Experiences
        </Link>
      </PageHero>

      <section className="section-pad surface-paper">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-8 space-y-10">
              <div className="space-y-5">
                {exp.fullDescription.map((para, i) => (
                  <p key={i} className="text-[1rem] leading-[1.85] text-muted-grey">
                    {para}
                  </p>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {exp.gallery.map((g, i) => (
                  <EditorialImage
                    key={`${g.src}-${i}`}
                    src={g.src}
                    alt={g.alt}
                    aspectClass="aspect-[4/3]"
                  />
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-2">
                <div>
                  <p className="type-eyebrow text-gold-muted mb-4">Highlights</p>
                  <ul className="space-y-3">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3 text-[0.94rem] text-charcoal/85">
                        <span className="w-1.5 h-1.5 rounded-full bg-champagne-gold mt-2 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="type-eyebrow text-gold-muted mb-4">Sample Inclusions</p>
                  <ul className="space-y-2.5">
                    {exp.inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5 text-[0.9rem] text-muted-grey">
                        <Check className="w-4 h-4 text-champagne-gold shrink-0 mt-0.5" strokeWidth={1.6} />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <DemoNotice />
            </div>

            <aside className="lg:col-span-4 sticky top-28 bg-pure-white border border-soft-beige p-8 rounded-[2px]">
              <p className="type-eyebrow text-gold-muted">Sample Rate</p>
              <p className="mt-2 font-serif text-[2.2rem] text-midnight-navy leading-none">
                {formatInr(exp.samplePriceInr)}
              </p>
              <p className="mt-1.5 text-[0.78rem] text-muted-grey">{exp.priceUnit}</p>

              <div className="my-6 hairline" />

              <div className="space-y-3.5 text-[0.86rem]">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-muted-grey">
                    <Clock className="w-4 h-4 text-champagne-gold" strokeWidth={1.5} />
                    Duration
                  </span>
                  <span className="text-midnight-navy">{exp.duration}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-muted-grey">
                    <Sun className="w-4 h-4 text-champagne-gold" strokeWidth={1.5} />
                    Best Time
                  </span>
                  <span className="text-midnight-navy text-right">{exp.bestTime}</span>
                </div>
              </div>

              <div className="mt-8 space-y-3">
                <ButtonLink href="/contact" variant="primary" className="w-full">
                  Enquire About This Experience
                </ButtonLink>
                <ButtonLink href="/booking" variant="outline-dark" className="w-full">
                  Pair With a Stay
                </ButtonLink>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section-pad bg-pure-white border-t border-soft-beige">
        <div className="editorial-container">
          <h2 className="type-section text-midnight-navy mb-10">
            More Experiences
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {others.map((o) => (
              <Link key={o.id} href={`/experiences/${o.slug}`} className="group block">
                <EditorialImage
                  src={o.heroImage}
                  alt={o.title}
                  aspectClass="aspect-[4/3]"
                  imageClassName="group-hover:scale-[1.03]"
                />
                <p className="mt-4 type-eyebrow text-gold-muted">{o.category}</p>
                <h3 className="mt-1 font-serif text-[1.5rem] text-midnight-navy group-hover:text-gold-muted transition-colors">
                  {o.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
