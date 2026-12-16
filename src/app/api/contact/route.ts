import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { contactFormSchema } from "@/lib/validations/contact";
import { isRateLimited } from "@/lib/rate-limit";
import { siteConfig } from "@/lib/site-config";

function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  return forwardedFor?.split(",")[0]?.trim() ?? "unknown";
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 },
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = contactFormSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid submission", issues: parsed.error.issues },
      { status: 400 },
    );
  }

  // Honeypot tripped: pretend success so bots don't learn to adapt.
  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  const {
    name,
    company,
    email,
    phone,
    service,
    pickupLocation,
    destination,
    cargoDescription,
    estimatedWeight,
    preferredDate,
    additionalRequirements,
  } = parsed.data;

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !toEmail) {
    console.error("Contact form: missing RESEND_API_KEY or CONTACT_TO_EMAIL");
    return NextResponse.json(
      { error: "Email service is not configured" },
      { status: 500 },
    );
  }

  const resend = new Resend(apiKey);
  const fromAddress = `${siteConfig.name} <quotes@katieno-enterprises.com>`;

  const { error } = await resend.emails.send({
    from: fromAddress,
    to: toEmail,
    replyTo: email,
    subject: `New quote request from ${name} — ${service}`,
    text: [
      `Name: ${name}`,
      company && `Company: ${company}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      `Pickup location: ${pickupLocation}`,
      `Destination: ${destination}`,
      estimatedWeight && `Estimated weight: ${estimatedWeight}`,
      preferredDate && `Preferred date: ${preferredDate}`,
      "",
      `Cargo description: ${cargoDescription}`,
      additionalRequirements && `\nAdditional requirements: ${additionalRequirements}`,
    ]
      .filter(Boolean)
      .join("\n"),
  });

  if (error) {
    console.error("Contact form: Resend send failed", error);
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 502 },
    );
  }

  // Best-effort acknowledgement to the customer — never fail the request
  // over this, since the business has already received the enquiry above.
  try {
    const { error: acknowledgementError } = await resend.emails.send({
      from: fromAddress,
      to: email,
      replyTo: siteConfig.email,
      subject: `We've received your quote request — ${siteConfig.name}`,
      text: [
        `Hi ${name},`,
        "",
        `Thanks for reaching out to ${siteConfig.name}. We've received your request for ${service} and will get back to you shortly with a quote.`,
        "",
        "Summary of your request:",
        `- Pickup: ${pickupLocation}`,
        `- Destination: ${destination}`,
        `- Cargo: ${cargoDescription}`,
        "",
        `If anything changes in the meantime, reply to this email or reach us at ${siteConfig.phone}.`,
        "",
        siteConfig.name,
      ].join("\n"),
    });
    if (acknowledgementError) {
      console.error(
        "Contact form: acknowledgement email failed to send",
        acknowledgementError,
      );
    }
  } catch (acknowledgementError) {
    console.error(
      "Contact form: acknowledgement email threw",
      acknowledgementError,
    );
  }

  return NextResponse.json({ ok: true });
}
