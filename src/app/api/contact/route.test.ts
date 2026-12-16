import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const sendMock = vi.fn();

vi.mock("resend", () => ({
  Resend: class {
    emails = { send: sendMock };
  },
}));

async function importRoute() {
  const mod = await import("./route");
  return mod.POST;
}

function makeRequest(body: unknown, ip = "1.2.3.4") {
  return new NextRequest("http://localhost/api/contact", {
    method: "POST",
    headers: { "x-forwarded-for": ip, "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

const validBody = {
  name: "Jane Doe",
  email: "jane@acme.com",
  phone: "+254700000000",
  service: "Long-Haul Trucking",
  pickupLocation: "Nairobi",
  destination: "Mombasa",
  cargoDescription: "10 pallets of packaged goods, weekly.",
  website: "",
};

describe("POST /api/contact", () => {
  beforeEach(() => {
    vi.resetModules();
    sendMock.mockReset();
    sendMock.mockResolvedValue({ data: { id: "email_123" }, error: null });
    process.env.RESEND_API_KEY = "test-key";
    process.env.CONTACT_TO_EMAIL = "sales@katieno.co.ke";
  });

  it("sends a business email and a customer acknowledgement, and returns ok", async () => {
    const POST = await importRoute();
    const response = await POST(makeRequest(validBody, "10.0.0.1"));

    expect(response.status).toBe(200);
    expect(sendMock).toHaveBeenCalledTimes(2);
    expect(sendMock.mock.calls[0][0]).toMatchObject({
      to: "sales@katieno.co.ke",
      replyTo: "jane@acme.com",
    });
    expect(sendMock.mock.calls[1][0]).toMatchObject({ to: "jane@acme.com" });
    const body = await response.json();
    expect(body).toEqual({ ok: true });
  });

  it("still returns ok when only the acknowledgement email fails", async () => {
    sendMock
      .mockResolvedValueOnce({ data: { id: "email_123" }, error: null })
      .mockResolvedValueOnce({ data: null, error: { message: "boom" } });
    const POST = await importRoute();
    const response = await POST(makeRequest(validBody, "10.0.0.7"));

    expect(response.status).toBe(200);
    expect(sendMock).toHaveBeenCalledTimes(2);
  });

  it("returns 400 for an invalid submission", async () => {
    const POST = await importRoute();
    const response = await POST(
      makeRequest({ ...validBody, email: "not-an-email" }, "10.0.0.2"),
    );

    expect(response.status).toBe(400);
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("skips sending when the honeypot field is filled", async () => {
    const POST = await importRoute();
    const response = await POST(
      makeRequest({ ...validBody, website: "http://spam.example" }, "10.0.0.3"),
    );

    expect(response.status).toBe(200);
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("returns 500 when email service env vars are missing", async () => {
    delete process.env.RESEND_API_KEY;
    const POST = await importRoute();
    const response = await POST(makeRequest(validBody, "10.0.0.4"));

    expect(response.status).toBe(500);
    expect(sendMock).not.toHaveBeenCalled();
  });

  it("returns 502 when Resend fails to send", async () => {
    sendMock.mockResolvedValue({ data: null, error: { message: "boom" } });
    const POST = await importRoute();
    const response = await POST(makeRequest(validBody, "10.0.0.5"));

    expect(response.status).toBe(502);
  });

  it("rate limits repeated requests from the same IP", async () => {
    const POST = await importRoute();
    const ip = "10.0.0.6";
    for (let i = 0; i < 5; i++) {
      await POST(makeRequest(validBody, ip));
    }
    const response = await POST(makeRequest(validBody, ip));
    expect(response.status).toBe(429);
  });
});
