import { siteConfig } from "@/lib/site-config";
import type { ContactFormValues } from "@/lib/validations/contact";

type QuoteRequest = Omit<ContactFormValues, "website">;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Inline styles throughout: most email clients strip <style> blocks or
// ignore classes, so layout/branding has to travel on each element.
function wrapEmail(bodyHtml: string): string {
  return `<!DOCTYPE html>
<html>
  <body style="margin:0; padding:0; background-color:#f4f4f5; font-family: Arial, Helvetica, sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f5; padding:24px 0;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff; border-radius:8px; overflow:hidden; max-width:600px; width:100%;">
            <tr>
              <td style="background:linear-gradient(135deg, #f59e0b, #ea580c); padding:20px 24px;">
                <a href="${siteConfig.url}" style="text-decoration:none;">
                  <table role="presentation" cellpadding="0" cellspacing="0">
                    <tr>
                      <td style="padding-right:12px;">
                        <img src="${siteConfig.url}/logo-mark.png" width="36" height="36" alt="${escapeHtml(siteConfig.name)}" style="display:block; border-radius:6px;" />
                      </td>
                      <td>
                        <span style="color:#ffffff; font-size:18px; font-weight:bold;">${escapeHtml(siteConfig.name)}</span>
                      </td>
                    </tr>
                  </table>
                </a>
              </td>
            </tr>
            <tr>
              <td style="padding:28px 24px;">
                ${bodyHtml}
              </td>
            </tr>
            <tr>
              <td style="padding:16px 24px; background-color:#f4f4f5; border-top:1px solid #e4e4e7;">
                <p style="margin:0; font-size:12px; color:#71717a;">
                  ${escapeHtml(siteConfig.name)} · ${escapeHtml(siteConfig.address)} · ${telLink(siteConfig.phone)}
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function telLink(phone: string): string {
  const href = `tel:${phone.replace(/[^+\d]/g, "")}`;
  return `<a href="${href}" style="color:inherit; text-decoration:none; white-space:nowrap;">${escapeHtml(phone)}</a>`;
}

function ctaButton(label: string, href: string): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:20px;">
    <tr>
      <td style="border-radius:6px; background:linear-gradient(135deg, #f59e0b, #ea580c);">
        <a href="${href}" style="display:inline-block; padding:10px 20px; font-size:14px; font-weight:bold; color:#ffffff; text-decoration:none;">${escapeHtml(label)}</a>
      </td>
    </tr>
  </table>`;
}

function detailRow(label: string, value: string | undefined | null): string {
  if (!value) return "";
  return `<tr>
    <td style="padding:6px 12px 6px 0; font-size:13px; color:#71717a; white-space:nowrap; vertical-align:top;">${escapeHtml(label)}</td>
    <td style="padding:6px 0; font-size:14px; color:#18181b;">${escapeHtml(value)}</td>
  </tr>`;
}

function detailsTable(rows: string): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:12px; border-collapse:collapse;">${rows}</table>`;
}

export function renderQuoteNotificationEmail(data: QuoteRequest): {
  html: string;
  text: string;
} {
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
  } = data;

  const html = wrapEmail(`
    <h1 style="margin:0 0 4px; font-size:18px; color:#18181b;">New quote request</h1>
    <p style="margin:0 0 16px; font-size:14px; color:#71717a;">${escapeHtml(service)}</p>
    ${detailsTable(
      [
        detailRow("Name", name),
        detailRow("Company", company),
        detailRow("Email", email),
        detailRow("Phone", phone),
        detailRow("Pickup location", pickupLocation),
        detailRow("Destination", destination),
        detailRow("Estimated weight", estimatedWeight),
        detailRow("Preferred date", preferredDate),
      ].join(""),
    )}
    <h2 style="margin:20px 0 4px; font-size:14px; color:#18181b;">Cargo description</h2>
    <p style="margin:0; font-size:14px; color:#27272a; white-space:pre-wrap;">${escapeHtml(cargoDescription)}</p>
    ${
      additionalRequirements
        ? `<h2 style="margin:20px 0 4px; font-size:14px; color:#18181b;">Additional requirements</h2>
    <p style="margin:0; font-size:14px; color:#27272a; white-space:pre-wrap;">${escapeHtml(additionalRequirements)}</p>`
        : ""
    }
  `);

  const text = [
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
    .join("\n");

  return { html, text };
}

export function renderQuoteAcknowledgementEmail(data: QuoteRequest): {
  html: string;
  text: string;
} {
  const { name, service, pickupLocation, destination, cargoDescription } = data;

  const html = wrapEmail(`
    <h1 style="margin:0 0 12px; font-size:18px; color:#18181b;">Hi ${escapeHtml(name)},</h1>
    <p style="margin:0 0 16px; font-size:14px; color:#27272a; line-height:1.5;">
      Thanks for reaching out to ${escapeHtml(siteConfig.name)}. We've received your request for
      <strong>${escapeHtml(service)}</strong> and will get back to you shortly with a quote.
    </p>
    <h2 style="margin:0 0 4px; font-size:14px; color:#18181b;">Summary of your request</h2>
    ${detailsTable(
      [
        detailRow("Pickup", pickupLocation),
        detailRow("Destination", destination),
        detailRow("Cargo", cargoDescription),
      ].join(""),
    )}
    <p style="margin:20px 0 0; font-size:14px; color:#27272a; line-height:1.5;">
      If anything changes in the meantime, reply to this email or reach us at ${telLink(siteConfig.phone)}.
    </p>
    ${ctaButton("Visit Our Website", siteConfig.url)}
  `);

  const text = [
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
    siteConfig.url,
  ].join("\n");

  return { html, text };
}
