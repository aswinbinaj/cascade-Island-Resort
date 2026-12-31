import { Suspense } from "react";
import { PageHero } from "@/components/layout/PageHero";
import { BookingFlow } from "@/components/booking/BookingFlow";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Book Cat's Claw Home Stay",
  description:
    "Book King Size AC rooms (₹2,500/night + GST), extra beds, boating (₹500 + GST min), and kayaking (₹200/person) at Cat's Claw Home Stay, Cascade Island.",
  image: "/images/rooms/room-blue-king-ac.jpg",
});

export default function BookingPage() {
  return (
    <>
      <PageHero
        eyebrow="Cat's Claw Home Stay · Reservations"
        title="Book Your Stay & Activities"
        description="3 well-maintained King Size AC rooms (12 × 12 ft) · ₹2,500 / night + GST · Check-in 2:00 PM · Check-out 12:00 PM."
        image="/images/property/lagoon-aerial.jpg"
        imageAlt="Cascade Island backwater sanctuary"
        compact
      />
      <Suspense
        fallback={
          <div className="editorial-container py-20 text-center text-muted-grey">
            Loading booking page…
          </div>
        }
      >
        <BookingFlow />
      </Suspense>
    </>
  );
}
