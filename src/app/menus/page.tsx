import { PageHero } from "@/components/layout/PageHero";
import { MenuExplorer } from "@/components/dining/MenuExplorer";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Food Menu — Cascade Island",
  description:
    "Official Cascade Island restaurant menu: Seafood Platter (₹3,990), Live Grilled Fish, Seafood, Meat Items, Meals, Breads, Veg & Sides, Kallu, Quick Drinks & Ice Creams.",
  image: "/images/cuisine-kerala-feast.jpg",
});

export default function MenusPage() {
  return (
    <>
      <PageHero
        eyebrow="On-Site Restaurant · Official Menu"
        title="Cascade Island Food Menu"
        description="Fresh live-grilled fish, our signature Seafood Platter (₹3,990/-), coastal Kerala roasts, meals, breads, vegetarian dishes, drinks, and ice creams — with item codes for easy ordering."
        image="/images/cuisine-kerala-feast.jpg"
        imageAlt="Cascade Island seafood and Kerala coastal dishes"
        compact
      />
      <MenuExplorer />
    </>
  );
}
