"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { RESORT_INFO } from "@/data/resort";
import { newsletterSchema } from "@/lib/validation";

type NewsletterInput = { email: string };

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewsletterInput>({
    resolver: zodResolver(newsletterSchema),
  });

  const onSubmit = () => {
    setSubscribed(true);
    reset();
  };

  return (
    <footer className="bg-midnight-navy text-warm-ivory">
      {/* Subtle gold hairline top */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-champagne-gold/40 to-transparent" />

      <div className="editorial-container py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block">
              <BrandLogo variant="light" size="footer" />
            </Link>
            <p className="text-[0.92rem] leading-[1.8] text-warm-ivory/72 max-w-sm">
              {RESORT_INFO.shortIntro}
            </p>
            <div className="pt-2 text-[0.82rem] text-warm-ivory/65 space-y-1.5">
              <p>{RESORT_INFO.region}</p>
              <p>{RESORT_INFO.phonePlaceholder}</p>
              <p>{RESORT_INFO.emailPlaceholder}</p>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <p className="type-eyebrow text-champagne-gold mb-5">Explore</p>
            <ul className="space-y-3 text-[0.88rem] text-warm-ivory/75">
              <li>
                <Link href="/about" className="hover:text-warm-ivory transition-colors">
                  The Island
                </Link>
              </li>
              <li>
                <Link href="/experiences" className="hover:text-warm-ivory transition-colors">
                  Experiences
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-warm-ivory transition-colors">
                  Facilities
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-warm-ivory transition-colors">
                  Events &amp; Celebrations
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-warm-ivory transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-warm-ivory transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Stay & Dining */}
          <div className="lg:col-span-3">
            <p className="type-eyebrow text-champagne-gold mb-5">Stay &amp; Dining</p>
            <ul className="space-y-3 text-[0.88rem] text-warm-ivory/75">
              <li>
                <Link href="/stay" className="hover:text-warm-ivory transition-colors">
                  Cat&apos;s Claw Home Stay
                </Link>
              </li>
              <li>
                <Link
                  href="/stay/cats-claw-home-stay"
                  className="hover:text-warm-ivory transition-colors"
                >
                  King Size Room (₹2,500 + GST)
                </Link>
              </li>
              <li>
                <Link
                  href="/stay/full-home-stay"
                  className="hover:text-warm-ivory transition-colors"
                >
                  All 3 Rooms (Full Home Stay)
                </Link>
              </li>
              <li>
                <Link href="/dining" className="hover:text-warm-ivory transition-colors">
                  Island Dining
                </Link>
              </li>
              <li>
                <Link href="/menus" className="hover:text-warm-ivory transition-colors">
                  Restaurant Menus
                </Link>
              </li>
              <li>
                <Link href="/offers" className="hover:text-warm-ivory transition-colors">
                  Offers &amp; Packages
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <p className="type-eyebrow text-champagne-gold mb-5">Private Notes</p>
            <p className="text-[0.88rem] leading-[1.75] text-warm-ivory/70 mb-5">
              Receive seasonal dispatches, culinary previews, and island stories as Cascade Island prepares to welcome guests.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2.5 py-3 px-4 border border-champagne-gold/40 bg-navy-soft/40 text-[0.82rem] text-warm-ivory/90">
                <Check className="w-4 h-4 text-champagne-gold shrink-0" />
                <span>Thank you — demo subscription preview recorded.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3">
                <div className="flex border-b border-warm-ivory/30 focus-within:border-champagne-gold transition-colors">
                  <input
                    type="email"
                    placeholder="Your email address"
                    aria-label="Email address for newsletter"
                    {...register("email")}
                    className="w-full bg-transparent py-2.5 text-[0.88rem] text-warm-ivory placeholder:text-warm-ivory/40 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="pl-3 pr-1 text-champagne-gold hover:text-warm-ivory transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" strokeWidth={1.6} />
                  </button>
                </div>
                {errors.email && (
                  <p className="text-[0.76rem] text-[#e7b59a]">{errors.email.message}</p>
                )}
              </form>
            )}

            <div className="mt-8 flex items-center gap-5 text-[0.76rem] uppercase tracking-[0.16em] text-warm-ivory/60">
              <Link href="/contact" className="hover:text-champagne-gold transition-colors">
                Contact
              </Link>
              <Link href="/booking" className="hover:text-champagne-gold transition-colors">
                Reserve
              </Link>
              <a
                href={RESORT_INFO.whatsappPlaceholder}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-champagne-gold transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-16 pt-8 border-t border-warm-ivory/10 flex flex-col md:flex-row md:items-center justify-between gap-4 text-[0.78rem] text-warm-ivory/55">
          <div className="space-y-1">
            <p>© {new Date().getFullYear()} Cascade Island. All rights reserved.</p>
            <p className="text-[0.72rem] text-warm-ivory/45">
              Frontend preview — placeholder photography, sample rates &amp; demonstration content.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/privacy" className="hover:text-warm-ivory transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-warm-ivory transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link
              href="/cancellation-policy"
              className="hover:text-warm-ivory transition-colors"
            >
              Booking &amp; Cancellation Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
