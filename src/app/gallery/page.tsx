import { PageHero } from "@/components/layout/PageHero";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { DemoNotice } from "@/components/ui/DemoNotice";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Gallery",
  description:
    "Explore the visual mood and architectural atmosphere inspiring Cascade Island across accommodation, dining, water, and nature.",
  image: "/images/hero-backwater.jpg",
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
        description="A curated visual preview illustrating the serene aesthetic direction of Cascade Island."
        image="/images/exp-kayaking.jpg"
        imageAlt="Narrow Kerala backwater canal shaded by overhanging palms in morning light"
        compact
      />
      <div className="editorial-container pt-8">
        <DemoNotice message="Illustrative photography placeholder set — actual on-property photographs of Cascade Island will replace these images once provided." />
      </div>
      <GalleryClient />
    </>
  );
}
