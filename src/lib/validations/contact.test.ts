import { describe, expect, it } from "vitest";
import { contactFormSchema } from "./contact";

const validPayload = {
  name: "Jane Doe",
  company: "Acme Ltd",
  email: "jane@acme.com",
  phone: "+254700000000",
  cargoType: "Palletized goods",
  route: "Nairobi -> Mombasa",
  message: "Need a quote for 10 pallets, weekly.",
  website: "",
};

describe("contactFormSchema", () => {
  it("accepts a fully valid submission", () => {
    const result = contactFormSchema.safeParse(validPayload);
    expect(result.success).toBe(true);
  });

  it("accepts a submission with only required fields", () => {
    const result = contactFormSchema.safeParse({
      name: "Jane Doe",
      email: "jane@acme.com",
      message: "Need a quote for 10 pallets.",
    });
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

  it("rejects a missing message", () => {
    const rest: Partial<typeof validPayload> = { ...validPayload };
    delete rest.message;
    const result = contactFormSchema.safeParse(rest);
    expect(result.success).toBe(false);
  });

  it("rejects a message that is too short", () => {
    const result = contactFormSchema.safeParse({
      ...validPayload,
      message: "short",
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
