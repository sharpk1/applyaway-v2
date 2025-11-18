// app/api/send-resume-email/route.ts
import { NextResponse } from "next/server";
import { ServerClient } from "postmark";

// ------------- CONFIG -------------
const FROM_EMAIL = "info@altiro.io"; // must be a verified Postmark Sender Signature
const MESSAGE_STREAM = "outbound"; // or your custom stream name

// Build your magic link. In production you’ll generate a secure token.
// For now, this accepts a link from the client or falls back to a safe page.
function buildMagicLink(magicLink?: string) {
  const base =
    process.env.NEXT_PUBLIC_APP_URL || "https://applyaway-v2.vercel.app";
  return magicLink || `${base}/resume-checker/results`;
}

// Very small templating helper replacing [PLACEHOLDER]s in your HTML
function renderEmailHTML({
  homepageUrl,
  logoUrl,
  magicLink,
}: {
  homepageUrl: string;
  logoUrl: string;
  magicLink: string;
}) {
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Your Resume Report</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <style>
    @media screen and (max-width: 599px) {.container{width:100%!important}.btn a{display:block!important}}
    .preheader{display:none!important;visibility:hidden;opacity:0;color:transparent;height:0;width:0;overflow:hidden;mso-hide:all}
  </style>
</head>
<body style="margin:0;padding:0;background:#F8FAFC;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111827;">
  <div class="preheader">Your resume report is ready. Unlock the full breakdown now.</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
    <tr>
      <td align="center" style="padding:24px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" class="container" style="max-width:600px;background:#ffffff;border-radius:10px;border:1px solid #E5E7EB;">
          <tr>
            <td style="padding:20px 24px;border-bottom:1px solid #E5E7EB;">
              <a href="https://applyaway-v2.vercel.app/" target="_blank">
                <img src="https://applyaway-v2.vercel.app/image.png" alt="ApplyAway" width="140" style="display:block;border:0;">
              </a>
            </td>
          </tr>
          <tr>
            <td style="padding:28px;">
              <h1 style="margin:0 0 12px 0;font-size:22px;font-weight:700;">Your Resume Report is Ready!</h1>
              <p style="margin:0 0 20px 0;font-size:15px;line-height:1.5;color:#374151;">
                We’ve analyzed your resume. Click below to see your full breakdown, insights, and recommendations.
              </p>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:20px auto;">
                <tr>
                  <td bgcolor="#16A34A" style="border-radius:8px;">
                    <a href="${magicLink}" target="_blank" style="display:inline-block;padding:14px 26px;font-size:16px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:8px;">
                      View My Resume Report
                    </a>
                  </td>
                </tr>
              </table>
              <p style="margin:10px 0 0 0;font-size:12px;color:#6B7280;text-align:center;">
                This link expires in 72 hours for your security.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:18px 24px;border-top:1px solid #E5E7EB;font-size:12px;color:#6B7280;text-align:center;">
              Sent by ApplyAway · Denver, CO<br>
              <a href="${homepageUrl}/preferences" style="color:#6B7280;">Manage preferences</a> ·
              <a href="${homepageUrl}/unsubscribe" style="color:#6B7280;">Unsubscribe</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
  return html;
}

export async function POST(req: Request) {
  try {
    const { to, magicLink } = await req.json();

    if (!to || typeof to !== "string") {
      return NextResponse.json(
        { error: "Missing 'to' email" },
        { status: 400 }
      );
    }

    const client = new ServerClient(process.env.POSTMARK_SERVER_TOKEN!);

    const homepageUrl =
      process.env.NEXT_PUBLIC_APP_URL || "https://applyaway-v2.vercel.app";
    const logoUrl = `${homepageUrl}/applyaway-logo.png`; // make sure the logo exists at /public/applyaway-logo.png
    const finalMagicLink = buildMagicLink(magicLink);
    const HtmlBody = renderEmailHTML({
      homepageUrl,
      logoUrl,
      magicLink: finalMagicLink,
    });

    const result = await client.sendEmail({
      From: FROM_EMAIL,
      To: to,
      Subject: "ApplyAway: Your Resume Report is Ready!",
      HtmlBody,
      TextBody:
        `Your resume report is ready. View it here: ${finalMagicLink}\n\n` +
        `If you didn't request this, you can ignore this email.`,
      MessageStream: MESSAGE_STREAM,
      TrackOpens: true,
    });

    return NextResponse.json({ ok: true, result });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json(
      { error: err?.message || "Send failed" },
      { status: 500 }
    );
  }
}
