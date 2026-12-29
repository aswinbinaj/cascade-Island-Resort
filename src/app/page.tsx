import { HeroSection } from "@/components/home/HeroSection";
import { AvailabilityBar } from "@/components/home/AvailabilityBar";
import { WelcomeSection } from "@/components/home/WelcomeSection";
import { AccommodationShowcase } from "@/components/home/AccommodationShowcase";
import { ExperiencesSection } from "@/components/home/ExperiencesSection";
import { DiningSection } from "@/components/home/DiningSection";
import { FacilitiesSection } from "@/components/home/FacilitiesSection";
import { EventsSection } from "@/components/home/EventsSection";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { OffersSection } from "@/components/home/OffersSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AvailabilityBar />
      <WelcomeSection />
      <AccommodationShowcase />
      <ExperiencesSection />
      <DiningSection />
      <FacilitiesSection />
      <EventsSection />
      <GalleryPreview />
      <OffersSection />
      <FinalCtaSection />
    </>
  );
}
