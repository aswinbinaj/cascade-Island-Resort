"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";
import { z } from "zod";
import { bookingEnquirySchema, contactEnquirySchema } from "@/lib/validation";
import { cn } from "@/lib/utils";

type GeneralInput = z.infer<typeof contactEnquirySchema>;
type BookingEnquiryInput = z.infer<typeof bookingEnquirySchema>;

export function ContactForms() {
  const [tab, setTab] = useState<"general" | "booking">("general");
  const [submittedTab, setSubmittedTab] = useState<"general" | "booking" | null>(null);

  const generalForm = useForm<GeneralInput>({
    resolver: zodResolver(contactEnquirySchema),
    defaultValues: { subject: "General Enquiry" },
  });

  const bookingForm = useForm<BookingEnquiryInput>({
    resolver: zodResolver(bookingEnquirySchema),
    defaultValues: { accommodationInterest: "Cat's Claw Home Stay — 1 Room" },
  });

  return (
    <div className="bg-pure-white border border-soft-beige p-7 sm:p-10 rounded-[2px]">
      {/* Tabs */}
      <div className="flex border-b border-soft-beige mb-8 gap-8">
        <button
          type="button"
          onClick={() => {
            setTab("general");
            setSubmittedTab(null);
          }}
          className={cn(
            "pb-3.5 text-[0.76rem] uppercase tracking-[0.18em] border-b-2 transition-colors cursor-pointer",
            tab === "general"
              ? "border-champagne-gold text-midnight-navy font-medium"
              : "border-transparent text-muted-grey hover:text-midnight-navy"
          )}
        >
          General Enquiry
        </button>
        <button
          type="button"
          onClick={() => {
            setTab("booking");
            setSubmittedTab(null);
          }}
          className={cn(
            "pb-3.5 text-[0.76rem] uppercase tracking-[0.18em] border-b-2 transition-colors cursor-pointer",
            tab === "booking"
              ? "border-champagne-gold text-midnight-navy font-medium"
              : "border-transparent text-muted-grey hover:text-midnight-navy"
          )}
        >
          Booking Enquiry
        </button>
      </div>

      {submittedTab === tab ? (
        <div className="py-10 text-center space-y-4">
          <CheckCircle2 className="w-10 h-10 text-champagne-gold mx-auto" strokeWidth={1.4} />
          <h3 className="font-serif text-[1.9rem] text-midnight-navy">
            Enquiry Validated (Demo Preview)
          </h3>
          <p className="text-[0.92rem] text-muted-grey max-w-md mx-auto leading-[1.8]">
            Your form passed validation successfully. Because this website is frontend-only, no message has been transmitted to a live email server.
          </p>
          <button
            type="button"
            onClick={() => setSubmittedTab(null)}
            className="mt-4 px-6 py-2.5 border border-soft-beige text-midnight-navy text-[0.72rem] uppercase tracking-[0.18em] rounded-[2px] cursor-pointer"
          >
            Compose Another Message
          </button>
        </div>
      ) : tab === "general" ? (
        <form
          onSubmit={generalForm.handleSubmit(() => {
            setSubmittedTab("general");
            generalForm.reset();
          })}
          noValidate
          className="space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="gen-name" className="block text-[0.7rem] uppercase tracking-[0.16em] text-midnight-navy mb-2">
                Full Name *
              </label>
              <input
                id="gen-name"
                {...generalForm.register("name")}
                className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.92rem] focus:outline-none focus:border-champagne-gold rounded-[2px]"
              />
              {generalForm.formState.errors.name && (
                <p className="mt-1 text-[0.75rem] text-[#9b3d2b]">
                  {generalForm.formState.errors.name.message}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="gen-email" className="block text-[0.7rem] uppercase tracking-[0.16em] text-midnight-navy mb-2">
                Email Address *
              </label>
              <input
                id="gen-email"
                type="email"
                {...generalForm.register("email")}
                className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.92rem] focus:outline-none focus:border-champagne-gold rounded-[2px]"
              />
              {generalForm.formState.errors.email && (
                <p className="mt-1 text-[0.75rem] text-[#9b3d2b]">
                  {generalForm.formState.errors.email.message}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="gen-phone" className="block text-[0.7rem] uppercase tracking-[0.16em] text-midnight-navy mb-2">
                Phone Number *
              </label>
              <input
                id="gen-phone"
                type="tel"
                {...generalForm.register("phone")}
                className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.92rem] focus:outline-none focus:border-champagne-gold rounded-[2px]"
              />
              {generalForm.formState.errors.phone && (
                <p className="mt-1 text-[0.75rem] text-[#9b3d2b]">
                  {generalForm.formState.errors.phone.message}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="gen-subject" className="block text-[0.7rem] uppercase tracking-[0.16em] text-midnight-navy mb-2">
                Topic *
              </label>
              <select
                id="gen-subject"
                {...generalForm.register("subject")}
                className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.92rem] focus:outline-none focus:border-champagne-gold rounded-[2px]"
              >
                <option value="General Enquiry">General Enquiry</option>
                <option value="Dining & Menus">Dining &amp; Menus</option>
                <option value="Transfers & Directions">Transfers &amp; Directions</option>
                <option value="Media & Collaborations">Media &amp; Collaborations</option>
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="gen-message" className="block text-[0.7rem] uppercase tracking-[0.16em] text-midnight-navy mb-2">
              Message *
            </label>
            <textarea
              id="gen-message"
              rows={5}
              {...generalForm.register("message")}
              className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.92rem] focus:outline-none focus:border-champagne-gold rounded-[2px] resize-none"
            />
            {generalForm.formState.errors.message && (
              <p className="mt-1 text-[0.75rem] text-[#9b3d2b]">
                {generalForm.formState.errors.message.message}
              </p>
            )}
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center min-h-[48px] w-full sm:w-auto px-8 py-3 bg-midnight-navy text-warm-ivory hover:bg-navy-soft text-[0.75rem] font-semibold uppercase tracking-[0.16em] leading-none whitespace-nowrap cursor-pointer"
          >
            Preview Message
          </button>
        </form>
      ) : (
        <form
          onSubmit={bookingForm.handleSubmit(() => {
            setSubmittedTab("booking");
            bookingForm.reset();
          })}
          noValidate
          className="space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="bk-name" className="block text-[0.7rem] uppercase tracking-[0.16em] text-midnight-navy mb-2">
                Full Name *
              </label>
              <input
                id="bk-name"
                {...bookingForm.register("name")}
                className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.92rem] focus:outline-none focus:border-champagne-gold rounded-[2px]"
              />
              {bookingForm.formState.errors.name && (
                <p className="mt-1 text-[0.75rem] text-[#9b3d2b]">
                  {bookingForm.formState.errors.name.message}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="bk-email" className="block text-[0.7rem] uppercase tracking-[0.16em] text-midnight-navy mb-2">
                Email Address *
              </label>
              <input
                id="bk-email"
                type="email"
                {...bookingForm.register("email")}
                className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.92rem] focus:outline-none focus:border-champagne-gold rounded-[2px]"
              />
              {bookingForm.formState.errors.email && (
                <p className="mt-1 text-[0.75rem] text-[#9b3d2b]">
                  {bookingForm.formState.errors.email.message}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="bk-phone" className="block text-[0.7rem] uppercase tracking-[0.16em] text-midnight-navy mb-2">
                Mobile / WhatsApp *
              </label>
              <input
                id="bk-phone"
                type="tel"
                {...bookingForm.register("phone")}
                className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.92rem] focus:outline-none focus:border-champagne-gold rounded-[2px]"
              />
              {bookingForm.formState.errors.phone && (
                <p className="mt-1 text-[0.75rem] text-[#9b3d2b]">
                  {bookingForm.formState.errors.phone.message}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="bk-interest" className="block text-[0.7rem] uppercase tracking-[0.16em] text-midnight-navy mb-2">
                Sanctuary Interest *
              </label>
              <select
                id="bk-interest"
                {...bookingForm.register("accommodationInterest")}
                className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.92rem] focus:outline-none focus:border-champagne-gold rounded-[2px]"
              >
                <option value="Cat's Claw Home Stay — 1 Room">Cat&apos;s Claw Home Stay — 1 Room (₹2,500 + GST)</option>
                <option value="Cat's Claw Home Stay — 2 Rooms">Cat&apos;s Claw Home Stay — 2 Rooms (₹5,000 + GST)</option>
                <option value="Full Home Stay — All 3 Rooms">Full Home Stay — All 3 Rooms (₹7,500 + GST)</option>
                <option value="Boating & Kayaking">Boating &amp; Kayaking Activity</option>
              </select>
            </div>
            <div>
              <label htmlFor="bk-dates" className="block text-[0.7rem] uppercase tracking-[0.16em] text-midnight-navy mb-2">
                Preferred Dates *
              </label>
              <input
                id="bk-dates"
                placeholder="e.g. 12–15 Jan 2027"
                {...bookingForm.register("preferredDates")}
                className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.92rem] focus:outline-none focus:border-champagne-gold rounded-[2px]"
              />
              {bookingForm.formState.errors.preferredDates && (
                <p className="mt-1 text-[0.75rem] text-[#9b3d2b]">
                  {bookingForm.formState.errors.preferredDates.message}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="bk-guests" className="block text-[0.7rem] uppercase tracking-[0.16em] text-midnight-navy mb-2">
                Number of Guests *
              </label>
              <input
                id="bk-guests"
                placeholder="e.g. 2 Adults"
                {...bookingForm.register("guests")}
                className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.92rem] focus:outline-none focus:border-champagne-gold rounded-[2px]"
              />
              {bookingForm.formState.errors.guests && (
                <p className="mt-1 text-[0.75rem] text-[#9b3d2b]">
                  {bookingForm.formState.errors.guests.message}
                </p>
              )}
            </div>
          </div>
          <div>
            <label htmlFor="bk-notes" className="block text-[0.7rem] uppercase tracking-[0.16em] text-midnight-navy mb-2">
              Additional Notes
            </label>
            <textarea
              id="bk-notes"
              rows={4}
              {...bookingForm.register("notes")}
              className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.92rem] focus:outline-none focus:border-champagne-gold rounded-[2px] resize-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center min-h-[48px] w-full sm:w-auto px-8 py-3 bg-midnight-navy text-warm-ivory hover:bg-navy-soft text-[0.75rem] font-semibold uppercase tracking-[0.16em] leading-none whitespace-nowrap cursor-pointer"
          >
            Preview Booking Enquiry
          </button>
        </form>
      )}
    </div>
  );
}
