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
import { SectionWave } from "@/components/ui/SectionWave";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AvailabilityBar />
      <WelcomeSection />
      <AccommodationShowcase />
      <SectionWave from="#FFFFFF" to="#163026" />
      <ExperiencesSection />
      <SectionWave from="#163026" to="#F8F5EE" flip />
      <DiningSection />
      <FacilitiesSection />
      <SectionWave from="#FFFFFF" to="#06172E" />
      <EventsSection />
      <SectionWave from="#06172E" to="#F8F5EE" flip />
      <GalleryPreview />
      <OffersSection />
      <SectionWave from="#FFFFFF" to="#06172E" />
      <FinalCtaSection />
    </>
  );
}
