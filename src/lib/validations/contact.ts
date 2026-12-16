import { z } from "zod";

export const OTHER_SERVICE_VALUE = "Other";

export const contactFormSchema = z
  .object({
    name: z.string().trim().min(2, "Name is too short").max(100),
    company: z.string().trim().max(100).optional().or(z.literal("")),
    email: z.email("Enter a valid email address"),
    phone: z.string().trim().min(7, "Enter a valid phone number").max(30),
    service: z.string().trim().min(1, "Select a service"),
    otherServiceDetail: z.string().trim().max(150).optional().or(z.literal("")),
    pickupLocation: z.string().trim().min(2, "Enter a pickup location").max(150),
    destination: z.string().trim().min(2, "Enter a delivery destination").max(150),
    cargoDescription: z
      .string()
      .trim()
      .min(5, "Tell us a bit about your cargo")
      .max(1000),
    estimatedWeight: z.string().trim().max(50).optional().or(z.literal("")),
    preferredDate: z.string().trim().max(50).optional().or(z.literal("")),
    additionalRequirements: z.string().trim().max(2000).optional().or(z.literal("")),
    // Honeypot: real users never see or fill this field. Left permissive here
    // so a filled value still validates; the route handler checks and drops it.
    website: z.string().max(200).optional().or(z.literal("")),
  })
  .refine(
    (data) =>
      data.service !== OTHER_SERVICE_VALUE || !!data.otherServiceDetail,
    {
      message: "Tell us what service you need",
      path: ["otherServiceDetail"],
    },
  );

export type ContactFormValues = z.infer<typeof contactFormSchema>;
