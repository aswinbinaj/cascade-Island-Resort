import { BookingConfirmationView } from "@/components/booking/BookingConfirmationView";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Booking Request Preview",
  description: "Demonstration booking request confirmation preview for Cascade Island.",
});

export default function BookingConfirmationPage() {
  return (
    <div className="pt-20 surface-paper min-h-[80vh]">
      <BookingConfirmationView />
    </div>
  );
}
