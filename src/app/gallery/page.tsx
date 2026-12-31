import { PageHero } from "@/components/layout/PageHero";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Gallery",
  description:
    "Explore real photographs of Cat's Claw Home Stay, Cascade Island backwaters, dining hall, kayaks, mangrove trails, and surroundings.",
  image: "/images/property/lagoon-aerial.jpg",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Visual Journal"
        title={
          <>
            Light, Water &amp; Timber
          </>
        }
        description="Real photographs of Cat's Claw Home Stay, the backwater surroundings, dining spaces, kayaks, and mangrove walkways at Cascade Island."
        image="/images/property/river-palms-view.jpg"
        imageAlt="Elevated palm-framed view across the backwaters at Cascade Island"
        compact
      />
      <div className="editorial-container pt-8">
        <DemoNotice message="Property, room, dining-space, kayak, and backwater photos are real photographs from Cascade Island & Cat's Claw Home Stay. Plated food-dish photos are illustrative until dish photographs are supplied." />
      </div>
      <GalleryClient />
    </>
  );
}
