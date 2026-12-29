import { z } from "zod";

export const guestDetailsSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name must be fewer than 100 characters."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  mobile: z
    .string()
    .trim()
    .min(7, "Please enter a valid contact number.")
    .max(20, "Contact number appears too long.")
    .regex(/^[+\d\s\-()]+$/, "Please use digits, spaces, or + only."),
  country: z
    .string()
    .trim()
    .min(2, "Please select or enter your country."),
  city: z.string().max(80).optional(),
  idType: z.enum(["Aadhaar Card", "Passport"]),
  arrivalWindow: z.string().optional(),
  dietaryPreference: z.string().optional(),
  specialRequests: z
    .string()
    .max(600, "Please keep special requests under 600 characters.")
    .optional(),
  policyAccepted: z.boolean().refine((val) => val === true, {
    message: "Please acknowledge the resort rules and cancellation policy.",
  }),
});

export type GuestDetailsInput = z.infer<typeof guestDetailsSchema>;

export const contactEnquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .regex(/^[+\d\s\-()]+$/, "Please enter a valid phone number."),
  subject: z.string().trim().min(2, "Please select an enquiry topic."),
  message: z.string().trim().min(12, "Please share a few details about your enquiry."),
});

export const bookingEnquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .regex(/^[+\d\s\-()]+$/, "Please enter a valid phone number."),
  preferredDates: z.string().trim().min(4, "Please indicate preferred dates."),
  guests: z.string().trim().min(1, "Please specify number of guests."),
  accommodationInterest: z.string().trim().min(2, "Please choose an option."),
  notes: z.string().max(500).optional(),
});

export const eventEnquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().min(7, "Please enter a valid phone number."),
  occasion: z.string().trim().min(2, "Please select an occasion."),
  preferredMonth: z.string().trim().min(2, "Please indicate preferred dates or month."),
  estimatedGuests: z.string().trim().min(1, "Please estimate guest count."),
  vision: z.string().trim().min(10, "Tell us a little about your celebration vision."),
});

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
});
