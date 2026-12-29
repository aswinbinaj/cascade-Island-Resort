"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";
import { eventEnquirySchema } from "@/lib/validation";
import { z } from "zod";

type EventFormInput = z.infer<typeof eventEnquirySchema>;

export function EventEnquiryForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EventFormInput>({
    resolver: zodResolver(eventEnquirySchema),
    defaultValues: {
      occasion: "Intimate Destination Wedding",
    },
  });

  const onSubmit = () => {
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div className="bg-pure-white border border-champagne-gold/50 p-10 text-center rounded-[2px]">
        <CheckCircle2 className="w-10 h-10 text-champagne-gold mx-auto mb-4" strokeWidth={1.4} />
        <h3 className="font-serif text-[2rem] text-midnight-navy">
          Celebration Enquiry Previewed
        </h3>
        <p className="mt-3 text-[0.94rem] leading-[1.8] text-muted-grey max-w-md mx-auto">
          Thank you for testing the Cascade Island celebrations form. This demonstration interface does not transmit personal data to a live server.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-7 px-6 py-3 border border-soft-beige text-midnight-navy text-[0.74rem] uppercase tracking-[0.18em] rounded-[2px] cursor-pointer"
        >
          Send Another Preview
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="bg-pure-white border border-soft-beige p-7 sm:p-10 rounded-[2px] space-y-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="evt-name" className="block text-[0.72rem] uppercase tracking-[0.16em] text-midnight-navy mb-2">
            Full Name *
          </label>
          <input
            id="evt-name"
            type="text"
            placeholder="Your name"
            {...register("name")}
            className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.92rem] focus:outline-none focus:border-champagne-gold rounded-[2px]"
          />
          {errors.name && <p className="mt-1.5 text-[0.76rem] text-[#9b3d2b]">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="evt-email" className="block text-[0.72rem] uppercase tracking-[0.16em] text-midnight-navy mb-2">
            Email *
          </label>
          <input
            id="evt-email"
            type="email"
            placeholder="you@example.com"
            {...register("email")}
            className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.92rem] focus:outline-none focus:border-champagne-gold rounded-[2px]"
          />
          {errors.email && <p className="mt-1.5 text-[0.76rem] text-[#9b3d2b]">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="evt-phone" className="block text-[0.72rem] uppercase tracking-[0.16em] text-midnight-navy mb-2">
            Phone / WhatsApp *
          </label>
          <input
            id="evt-phone"
            type="tel"
            placeholder="+91 98000 00000"
            {...register("phone")}
            className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.92rem] focus:outline-none focus:border-champagne-gold rounded-[2px]"
          />
          {errors.phone && <p className="mt-1.5 text-[0.76rem] text-[#9b3d2b]">{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor="evt-occasion" className="block text-[0.72rem] uppercase tracking-[0.16em] text-midnight-navy mb-2">
            Occasion *
          </label>
          <select
            id="evt-occasion"
            {...register("occasion")}
            className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.92rem] focus:outline-none focus:border-champagne-gold rounded-[2px]"
          >
            <option value="Intimate Destination Wedding">Intimate Destination Wedding</option>
            <option value="Private Celebration / Milestone">Private Celebration / Milestone</option>
            <option value="Executive / Creative Retreat">Executive / Creative Retreat</option>
            <option value="Entire Island Buyout">Entire Island Buyout</option>
          </select>
        </div>

        <div>
          <label htmlFor="evt-month" className="block text-[0.72rem] uppercase tracking-[0.16em] text-midnight-navy mb-2">
            Preferred Dates / Month *
          </label>
          <input
            id="evt-month"
            type="text"
            placeholder="e.g. November 2027"
            {...register("preferredMonth")}
            className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.92rem] focus:outline-none focus:border-champagne-gold rounded-[2px]"
          />
          {errors.preferredMonth && (
            <p className="mt-1.5 text-[0.76rem] text-[#9b3d2b]">{errors.preferredMonth.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="evt-guests" className="block text-[0.72rem] uppercase tracking-[0.16em] text-midnight-navy mb-2">
            Estimated Guests *
          </label>
          <input
            id="evt-guests"
            type="text"
            placeholder="e.g. 30 guests"
            {...register("estimatedGuests")}
            className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.92rem] focus:outline-none focus:border-champagne-gold rounded-[2px]"
          />
          {errors.estimatedGuests && (
            <p className="mt-1.5 text-[0.76rem] text-[#9b3d2b]">{errors.estimatedGuests.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="evt-vision" className="block text-[0.72rem] uppercase tracking-[0.16em] text-midnight-navy mb-2">
          Tell Us About Your Vision *
        </label>
        <textarea
          id="evt-vision"
          rows={4}
          placeholder="Ceremony atmosphere, dining preferences, accommodation needs…"
          {...register("vision")}
          className="w-full px-4 py-3 border border-soft-beige bg-warm-ivory/40 text-[0.92rem] focus:outline-none focus:border-champagne-gold rounded-[2px] resize-none"
        />
        {errors.vision && <p className="mt-1.5 text-[0.76rem] text-[#9b3d2b]">{errors.vision.message}</p>}
      </div>

      <button
        type="submit"
        className="inline-flex items-center justify-center min-h-[48px] w-full sm:w-auto px-8 py-3 bg-midnight-navy text-warm-ivory hover:bg-navy-soft text-[0.75rem] font-semibold uppercase tracking-[0.16em] leading-none whitespace-nowrap cursor-pointer"
      >
        Preview Celebration Enquiry
      </button>
    </form>
  );
}
