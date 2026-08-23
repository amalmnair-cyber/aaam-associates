import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation/contact";
import { sendContactConfirmation, sendContactNotification } from "@/lib/email/resend";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid input" }, { status: 400 });
  }

  if (!process.env.RESEND_API_KEY || !process.env.ADMIN_NOTIFICATION_EMAIL) {
    console.log("Contact form submission (email not configured):", parsed.data);
    return NextResponse.json({ ok: true });
  }

  try {
    await sendContactNotification(parsed.data);
    await sendContactConfirmation(parsed.data);
  } catch (error) {
    console.error("Failed to send contact email", error);
    return NextResponse.json({ error: "Something went wrong sending your message. Please try again." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
