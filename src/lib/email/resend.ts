import "server-only";
import { Resend } from "resend";
import { site } from "@/data/content";
import type { ContactInput } from "@/lib/validation/contact";

function getClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) throw new Error("RESEND_API_KEY is not configured.");
  return new Resend(apiKey);
}

function emailShell(bodyHtml: string) {
  return `
    <div style="font-family: Helvetica, Arial, sans-serif; max-width: 480px; margin: 0 auto; color: #231b16;">
      <p style="text-transform: uppercase; letter-spacing: 0.12em; font-size: 11px; color: #7a2a2a;">${site.brand}</p>
      ${bodyHtml}
    </div>
  `;
}

const interestLabel: Record<ContactInput["interest"], string> = {
  insurance: "Insurance",
  investments: "Investments",
  "government-rto": "Government & RTO Services",
  travel: "Travel Booking",
  documentation: "Documentation Services",
  "land-construction": "Land & Construction",
  "not-sure": "Not sure yet",
};

export async function sendContactNotification(input: ContactInput) {
  const to = process.env.ADMIN_NOTIFICATION_EMAIL;
  if (!to) throw new Error("ADMIN_NOTIFICATION_EMAIL is not configured.");

  const html = emailShell(`
    <h1 style="font-size: 20px; margin: 8px 0 20px;">New enquiry — ${interestLabel[input.interest]}</h1>
    <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
      <tr><td style="padding: 6px 0; color: #786a5f;">Name</td><td style="padding: 6px 0;">${escapeHtml(input.name)}</td></tr>
      <tr><td style="padding: 6px 0; color: #786a5f;">Email</td><td style="padding: 6px 0;">${escapeHtml(input.email)}</td></tr>
      ${input.phone ? `<tr><td style="padding: 6px 0; color: #786a5f;">Phone</td><td style="padding: 6px 0;">${escapeHtml(input.phone)}</td></tr>` : ""}
      <tr><td style="padding: 6px 0; color: #786a5f; vertical-align: top;">Message</td><td style="padding: 6px 0;">${escapeHtml(input.message)}</td></tr>
    </table>
  `);

  await getClient().emails.send({
    from: `${site.brand} <onboarding@resend.dev>`,
    to,
    replyTo: input.email,
    subject: `[${site.brand}] New enquiry from ${input.name}`,
    html,
  });
}

export async function sendContactConfirmation(input: ContactInput) {
  const html = emailShell(`
    <h1 style="font-size: 20px; margin: 8px 0 20px;">Thanks, ${escapeHtml(input.name.split(" ")[0])} — got it.</h1>
    <p style="font-size: 14px; line-height: 1.6;">
      Your message about ${interestLabel[input.interest].toLowerCase()} has come through. Expect a reply within
      a day or two, or a phone call if you left a number.
    </p>
    <p style="margin-top: 20px; font-size: 12px; color: #786a5f;">In the meantime, feel free to reply to this email with any questions.</p>
  `);

  await getClient().emails.send({
    from: `${site.brand} <onboarding@resend.dev>`,
    to: input.email,
    subject: `[${site.brand}] We've received your message`,
    html,
  });
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
