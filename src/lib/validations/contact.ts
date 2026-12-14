import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(100),
  company: z.string().trim().max(100).optional().or(z.literal("")),
  email: z.email("Enter a valid email address"),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  cargoType: z.string().trim().max(100).optional().or(z.literal("")),
  route: z.string().trim().max(200).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Tell us a bit more (min 10 characters)").max(2000),
  // Honeypot: real users never see or fill this field. Left permissive here
  // so a filled value still validates; the route handler checks and drops it.
  website: z.string().max(200).optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
