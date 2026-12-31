import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function FinalCtaSection() {
  return (
    <section className="relative w-full py-28 md:py-40 overflow-hidden bg-midnight-navy">
      <Image
        src="/images/property/fishing-net-dusk.jpg"
        alt="Traditional Chinese fishing net over tranquil reflective backwaters at Cascade Island"
        fill
        sizes="100vw"
        className="object-cover object-center opacity-70"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-midnight-navy/85 via-midnight-navy/48 to-midnight-navy/65"
        aria-hidden="true"
      />

      <div className="relative z-10 editorial-container text-center">
        <Reveal>
          <p className="type-eyebrow text-champagne-gold mb-6">
            Begin Your Journey
          </p>

          <h2 className="type-hero text-warm-ivory max-w-4xl mx-auto">
            Your Island Escape Awaits
          </h2>

          <p className="mt-6 max-w-lg mx-auto text-[0.98rem] md:text-[1.06rem] leading-[1.82] text-warm-ivory/82">
            Choose your preferred dates, private villa, and backwater experiences for a serene stay at Cascade Island.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <ButtonLink href="/booking" variant="gold" className="w-full sm:w-auto">
              Reserve Your Stay
            </ButtonLink>
            <ButtonLink
              href="/contact"
              variant="outline-light"
              className="w-full sm:w-auto"
            >
              Speak With Concierge
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
