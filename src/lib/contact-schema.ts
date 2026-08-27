import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your first and last name.")
    .max(80, "Keep your name under 80 characters."),
  company: z
    .string()
    .trim()
    .min(2, "Enter your company or organization.")
    .max(120, "Keep the company name under 120 characters."),
  email: z.string().trim().email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a phone number.")
    .max(30, "Keep the phone number under 30 characters."),
  location: z
    .string()
    .trim()
    .min(2, "Enter the facility city or ZIP.")
    .max(80, "Keep the location under 80 characters."),
  facilityType: z.enum([
    "Data center",
    "Cleanroom",
    "Medical",
    "Industrial",
    "Commercial / retail",
    "Other",
  ]),
  service: z.string().trim().min(1, "Choose a service."),
  facilitySize: z.string().trim().max(80).optional(),
  emergency: z.enum(["No", "Yes"]),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more about the facility.")
    .max(2000, "Keep the notes under 2,000 characters."),
  consent: z.boolean().refine((value) => value, {
    message: "Confirm that we may contact you about this request.",
  }),
  website: z.string().max(0).optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
