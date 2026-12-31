import { Compass, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForms } from "@/components/contact/ContactForms";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { RESORT_INFO } from "@/data/resort";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Connect with Cascade Island concierge placeholders, preview general and reservation enquiries, and explore arrival guidance.",
  image: "/images/property/lagoon-aerial.jpg",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Concierge & Arrival"
        title={
          <>
            Reach the Sanctuary
          </>
        }
        description="Placeholder contact details and demonstration enquiry interfaces ready to be connected to Cascade Island's verified desk."
        image="/images/property/jetty-sunset.jpg"
        imageAlt="Sunlit backwater channel and floating boat jetty beside Cascade Island"
        compact
      />

      <section className="section-pad surface-paper">
        <div className="editorial-container">
          <DemoNotice
            className="mb-12"
            message="Contact numbers, email addresses, map coordinates, and form submission responses shown here are demonstration placeholders. No real emails are sent."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Details Column */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="type-eyebrow text-gold-muted mb-3">Direct Desk</p>
                <h2 className="type-subheading text-midnight-navy">
                  Quietly at Your Service
                </h2>
              </div>

              <div className="space-y-6 border-y border-soft-beige py-8 text-[0.94rem]">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-champagne-gold shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <p className="text-[0.7rem] uppercase tracking-[0.18em] text-muted-grey mb-1">
                      Location Placeholder
                    </p>
                    <p className="text-midnight-navy leading-relaxed">
                      {RESORT_INFO.addressPlaceholder}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-champagne-gold shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <p className="text-[0.7rem] uppercase tracking-[0.18em] text-muted-grey mb-1">
                      Telephone (Placeholder)
                    </p>
                    <p className="text-midnight-navy">{RESORT_INFO.phonePlaceholder}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-champagne-gold shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <p className="text-[0.7rem] uppercase tracking-[0.18em] text-muted-grey mb-1">
                      Email (Placeholder)
                    </p>
                    <p className="text-midnight-navy">{RESORT_INFO.emailPlaceholder}</p>
                  </div>
                </div>
              </div>

              <a
                href={RESORT_INFO.whatsappPlaceholder}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 w-full sm:w-auto px-7 py-3.5 bg-forest-green text-warm-ivory hover:bg-forest-deep transition-colors text-[0.74rem] uppercase tracking-[0.18em] rounded-[2px]"
              >
                <MessageCircle className="w-4 h-4 text-champagne-gold" strokeWidth={1.6} />
                WhatsApp Concierge (Placeholder)
              </a>

              {/* Travel & Directions Card */}
              <div className="bg-pure-white border border-soft-beige p-6 space-y-3 rounded-[2px]">
                <div className="flex items-center gap-2.5 text-midnight-navy">
                  <Compass className="w-4 h-4 text-champagne-gold" strokeWidth={1.6} />
                  <p className="type-eyebrow">Directions &amp; Arrival</p>
                </div>
                <p className="text-[0.88rem] leading-[1.78] text-muted-grey">
                  Private boat boarding coordinates from the mainland jetty, recommended road routes from the nearest Kerala airport and railway station, and chauffeur transfer options will appear here once finalized.
                </p>
              </div>
            </div>

            {/* Interactive Enquiry Forms */}
            <div className="lg:col-span-7">
              <ContactForms />
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="mt-16 border border-soft-beige bg-ivory-deep/70 min-h-[300px] flex flex-col items-center justify-center text-center p-10 rounded-[2px]">
            <MapPin className="w-8 h-8 text-champagne-gold mb-3" strokeWidth={1.3} />
            <p className="type-eyebrow text-gold-muted mb-2">Interactive Location Map</p>
            <h3 className="font-serif text-[1.9rem] text-midnight-navy">
              Kerala Backwaters — Exact Jetty Coordinates Pending
            </h3>
            <p className="mt-2 max-w-lg text-[0.88rem] text-muted-grey leading-relaxed">
              An embedded interactive map showing Cascade Island and its mainland arrival jetty will be connected once verified GPS coordinates are supplied.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
