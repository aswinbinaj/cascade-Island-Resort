"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Pause, Play } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const mediaY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPaused(false);
    } else {
      video.pause();
      setIsPaused(true);
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full hero-viewport flex flex-col justify-end overflow-hidden bg-midnight-navy"
    >
      {/* Background looping video with poster fallback & restrained parallax */}
      <motion.div
        style={prefersReduced ? undefined : { y: mediaY }}
        className="absolute inset-0 -top-6 -bottom-6"
      >
        {prefersReduced ? (
          <Image
            src="/images/hero-backwater.jpg"
            alt="Secluded Kerala-inspired private island sanctuary overlooking calm backwaters at dusk"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[62%_center] md:object-center scale-[1.02]"
          />
        ) : (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/images/hero-backwater.jpg"
            aria-label="Aerial view of a tranquil tropical island surrounded by calm waters"
            className="w-full h-full object-cover object-[62%_center] md:object-center scale-[1.02]"
          >
            <source src="/videos/hero-backwater-first.mp4" type="video/mp4" />
            <Image
              src="/images/hero-backwater.jpg"
              alt="Secluded Kerala-inspired private island sanctuary overlooking calm backwaters"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </video>
        )}
      </motion.div>

      {/* Responsive directional gradient scrim — stronger on mobile for crisp contrast, lighter on desktop */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-midnight-navy/92 via-midnight-navy/48 to-midnight-navy/46 lg:from-midnight-navy/72 lg:via-midnight-navy/12 lg:to-midnight-navy/28"
        aria-hidden="true"
      />
      <div
        className="hidden lg:block absolute inset-0 bg-gradient-to-r from-midnight-navy/52 via-midnight-navy/10 to-transparent"
        aria-hidden="true"
      />

      {/* Compact floating video control on mobile/tablet — out of the CTA stack */}
      {!prefersReduced && (
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={isPaused ? "Play background video" : "Pause background video"}
          className="lg:hidden absolute top-[92px] right-5 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full border border-warm-ivory/45 bg-midnight-navy/45 backdrop-blur-sm text-warm-ivory hover:border-champagne-gold hover:text-champagne-gold transition-colors cursor-pointer"
        >
          {isPaused ? (
            <Play className="w-4 h-4 shrink-0 translate-x-[1px]" strokeWidth={1.8} />
          ) : (
            <Pause className="w-4 h-4 shrink-0" strokeWidth={1.8} />
          )}
        </button>
      )}

      {/* Lower-third editorial hero composition */}
      <motion.div
        style={prefersReduced ? undefined : { opacity: textOpacity }}
        className="relative z-10 editorial-container pt-24 pb-5 min-[380px]:pt-28 min-[380px]:pb-7 sm:pt-32 sm:pb-10 lg:pt-36 lg:pb-28"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 min-[380px]:gap-7 lg:gap-10">
          <div className="max-w-3xl">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="text-[0.65rem] min-[380px]:text-[0.72rem] sm:text-[0.78rem] font-semibold uppercase tracking-[0.11em] min-[380px]:tracking-[0.13em] sm:tracking-[0.16em] text-champagne-gold drop-shadow-[0_1px_6px_rgba(4,16,33,0.8)] mb-2.5 min-[380px]:mb-3.5 sm:mb-5 pr-12 min-[380px]:pr-0"
            >
              Kerala Backwaters · Cat&apos;s Claw Home Stay
            </motion.p>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif font-medium text-warm-ivory text-[1.92rem] min-[380px]:text-[2.2rem] sm:text-[3.1rem] lg:text-[4.65rem] leading-[1.08] min-[380px]:leading-[1.09] tracking-[-0.018em] drop-shadow-[0_2px_12px_rgba(4,16,33,0.38)]"
            >
              Beyond the Ordinary.
              <br />
              Into the Extraordinary.
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3 min-[380px]:mt-4 sm:mt-6 max-w-lg text-[0.9rem] min-[380px]:text-[0.98rem] md:text-[1.08rem] leading-[1.55] min-[380px]:leading-[1.68] sm:leading-[1.78] text-warm-ivory/90"
            >
              3 well-maintained King Size AC rooms beside tranquil backwaters — with Wi-Fi, an on-site restaurant, boating, and kayaking.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 min-[380px]:mt-7 sm:mt-9 flex flex-col sm:flex-row sm:items-center gap-2.5 min-[380px]:gap-3 sm:gap-7"
            >
              <ButtonLink href="/booking" variant="gold" className="w-full sm:w-auto">
                Reserve Your Stay
              </ButtonLink>
              {/* Matched outlined button on mobile for crisp symmetry; editorial underline link on desktop */}
              <div className="w-full sm:hidden">
                <ButtonLink
                  href="/about"
                  variant="outline-light"
                  className="w-full"
                >
                  Explore the Island
                </ButtonLink>
              </div>
              <div className="hidden sm:inline-flex">
                <Link
                  href="/about"
                  className="link-editorial text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-warm-ivory hover:text-champagne-gold transition-colors"
                >
                  Explore the Island
                  <ArrowRight className="w-4 h-4 text-champagne-gold shrink-0" strokeWidth={1.6} />
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Mobile & tablet scroll-to-availability cue */}
          <div className="lg:hidden pt-1 flex justify-center">
            <a
              href="#availability"
              aria-label="Scroll down to check availability"
              className="inline-flex flex-col items-center gap-1.5 text-warm-ivory/80 hover:text-champagne-gold transition-colors"
            >
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.22em]">
                Scroll to Check Availability
              </span>
              <motion.span
                animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                aria-hidden="true"
              >
                <ChevronDown className="w-4 h-4 text-champagne-gold" strokeWidth={1.8} />
              </motion.span>
            </a>
          </div>

          {/* Desktop video control & scroll cue */}
          <div className="hidden lg:flex flex-col items-end gap-5 pb-1 shrink-0">
            {!prefersReduced && (
              <button
                type="button"
                onClick={togglePlayback}
                aria-label={isPaused ? "Play background video" : "Pause background video"}
                className="inline-flex items-center justify-center gap-2 h-[38px] px-4 border border-warm-ivory/40 bg-midnight-navy/35 backdrop-blur-sm text-warm-ivory hover:border-champagne-gold hover:text-champagne-gold text-[0.68rem] font-semibold uppercase tracking-[0.16em] leading-none transition-colors cursor-pointer"
              >
                {isPaused ? (
                  <>
                    <Play className="w-3.5 h-3.5 shrink-0" strokeWidth={1.8} />
                    <span>Play</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5 shrink-0" strokeWidth={1.8} />
                    <span>Pause</span>
                  </>
                )}
              </button>
            )}

            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65, duration: 0.8 }}
              className="flex flex-col items-end gap-3"
              aria-hidden="true"
            >
              <span className="text-[0.68rem] uppercase tracking-[0.22em] text-warm-ivory/75">
                Scroll to Explore
              </span>
              <span className="w-28 h-px bg-warm-ivory/30 relative overflow-hidden">
                {!prefersReduced && (
                  <motion.span
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
                    className="absolute inset-y-0 left-0 w-1/2 bg-champagne-gold"
                  />
                )}
              </span>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
