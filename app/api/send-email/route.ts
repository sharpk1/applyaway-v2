// /api/send-email/route.ts
import { NextRequest, NextResponse } from "next/server";
import { ServerClient } from "postmark";

type WaitlistPayload = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  currentRole: string;
  tier: string; // "80-applications" | "200-applications" | "500-applications"
  consent: boolean; // must be true
  website: string;
};

export async function POST(request: NextRequest) {
  const client = new ServerClient(process.env.POSTMARK_SERVER_TOKEN || "");

  try {
    const body = (await request.json()) as Partial<WaitlistPayload>;

    if (typeof body.website === "string" && body.website.trim() !== "") {
      // You can 204 to avoid sending content back
      return new NextResponse(null, { status: 204 });
      // or: return NextResponse.json({ ok: true }, { status: 200 });
    }

    // minimal validation
    const required = ["email"] as const;
    for (const k of required) {
      if (!body[k]) {
        return NextResponse.json(
          { message: `Missing field: ${k}` },
          { status: 400 }
        );
      }
    }
    if (!body.consent) {
      return NextResponse.json(
        { message: "Consent is required." },
        { status: 400 }
      );
    }

    // Compose email
    const text = [
      `New ApplyAway Waitlist Submission`,
      `--------------------------------`,
      `Name: ${body.firstName} ${body.lastName}`,
      `Email: ${body.email}`,
      `Phone: ${body.phone}`,
      `Current Role/Industry: ${body.currentRole}`,
      `Tier: ${body.tier}`,
      `Consent: ${body.consent ? "Yes" : "No"}`,
      `Website: ${body.website}`,
    ].join("\n");

    const html = `
      <h2>New ApplyAway Waitlist Submission</h2>
      <table cellpadding="6" cellspacing="0" border="0">
        <tr><td><strong>Name</strong></td><td>${body.firstName} ${
      body.lastName
    }</td></tr>
        <tr><td><strong>Email</strong></td><td>${body.email}</td></tr>
        <tr><td><strong>Phone</strong></td><td>${body.phone}</td></tr>
        <tr><td><strong>Current Role/Industry</strong></td><td>${
          body.currentRole
        }</td></tr>
        <tr><td><strong>Tier</strong></td><td>${body.tier}</td></tr>
        <tr><td><strong>Consent</strong></td><td>${
          body.consent ? "Yes" : "No"
        }</td></tr>
        <tr><td><strong>Website</strong></td><td>${body.website}</td></tr>
      </table>
    `;

    await client.sendEmail({
      From: "kush@altiro.io",
      To: process.env.POSTMARK_TO_EMAIL || "kush@altiro.io",
      Subject: "New ApplyAway Waitlist Signup",
      TextBody: text,
      HtmlBody: html,
      MessageStream: process.env.POSTMARK_STREAM || "outbound",
      ReplyTo: body.email, // handy
      Metadata: {
        source: "applyaway-waitlist",
        tier: String(body.tier || ""),
      },
    });

    // (Optional) send a confirmation to the user:
    // await client.sendEmail({ ... })

    return NextResponse.json({ message: "Email sent" }, { status: 200 });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { message: "Failed to send email" },
      { status: 500 }
    );
  }
}
