import { describe, expect, it } from "vitest";
import { contactFormSchema } from "./contact";

const validPayload = {
  name: "Jane Doe",
  company: "Acme Ltd",
  email: "jane@acme.com",
  phone: "+254700000000",
  service: "Long-Haul Trucking",
  pickupLocation: "Nairobi",
  destination: "Mombasa",
  cargoDescription: "Palletized goods, 10 pallets, weekly.",
  estimatedWeight: "2 tonnes",
  preferredDate: "2026-01-15",
  additionalRequirements: "Needs a tail lift for loading.",
  website: "",
};

const requiredOnlyPayload = {
  name: "Jane Doe",
  email: "jane@acme.com",
  phone: "+254700000000",
  service: "Long-Haul Trucking",
  pickupLocation: "Nairobi",
  destination: "Mombasa",
  cargoDescription: "10 pallets of packaged goods.",
};

describe("contactFormSchema", () => {
  it("accepts a fully valid submission", () => {
    const result = contactFormSchema.safeParse(validPayload);
    expect(result.success).toBe(true);
  });

  it("accepts a submission with only required fields", () => {
    const result = contactFormSchema.safeParse(requiredOnlyPayload);
    expect(result.success).toBe(true);
  });

  it("rejects an invalid email", () => {
    const result = contactFormSchema.safeParse({
      ...validPayload,
      email: "not-an-email",
    });
    expect(result.success).toBe(false);
  });

  it("rejects a name that is too short", () => {
    const result = contactFormSchema.safeParse({ ...validPayload, name: "J" });
    expect(result.success).toBe(false);
  });

  it("rejects a missing phone number", () => {
    const rest: Partial<typeof validPayload> = { ...validPayload };
    delete rest.phone;
    const result = contactFormSchema.safeParse(rest);
    expect(result.success).toBe(false);
  });

  it("rejects a missing service", () => {
    const rest: Partial<typeof validPayload> = { ...validPayload };
    delete rest.service;
    const result = contactFormSchema.safeParse(rest);
    expect(result.success).toBe(false);
  });

  it("rejects a missing pickup location or destination", () => {
    const missingPickup: Partial<typeof validPayload> = { ...validPayload };
    delete missingPickup.pickupLocation;
    expect(contactFormSchema.safeParse(missingPickup).success).toBe(false);

    const missingDestination: Partial<typeof validPayload> = {
      ...validPayload,
    };
    delete missingDestination.destination;
    expect(contactFormSchema.safeParse(missingDestination).success).toBe(
      false,
    );
  });

  it("rejects a missing cargo description", () => {
    const rest: Partial<typeof validPayload> = { ...validPayload };
    delete rest.cargoDescription;
    const result = contactFormSchema.safeParse(rest);
    expect(result.success).toBe(false);
  });

  it("rejects a cargo description that is too short", () => {
    const result = contactFormSchema.safeParse({
      ...validPayload,
      cargoDescription: "hi",
    });
    expect(result.success).toBe(false);
  });

  it("still validates (shape-wise) when the honeypot field is filled", () => {
    // The schema stays permissive here; the route handler is what drops
    // honeypot-tripped submissions instead of surfacing them as spam.
    const result = contactFormSchema.safeParse({
      ...validPayload,
      website: "http://spam.example",
    });
    expect(result.success).toBe(true);
  });
});
