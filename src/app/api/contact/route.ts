import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

// ─── Gmail transporter ────────────────────────────────────────────────────────
// Uses Gmail SMTP with an App Password (NOT your real Gmail password).
// See .env.local for setup instructions.
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,   // e.g. support@globyskyteksolution.com
    pass: process.env.GMAIL_APP_PASSWORD, // 16-char App Password from Google
  },
});

const COMPANY_EMAIL = "support@globyskyteksolution.com";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, email, phone, service, message } = body;

    // ── Validate required fields ──────────────────────────────────────────────
    if (!fullName || !email || !service || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    const year = new Date().getFullYear();

    // ── 1. Notification email → support@globyskyteksolution.com ──────────────
    await transporter.sendMail({
      from: `"Globyskytek Website" <${process.env.GMAIL_USER}>`,
      to: COMPANY_EMAIL,
      replyTo: email,
      subject: "New Website Inquiry - Globyskytek Solutions",
      text: `
New Website Inquiry - Globyskytek Solutions
============================================

Name:           ${fullName}
Email:          ${email}
Phone:          ${phone || "Not provided"}
Service Needed: ${service}

Message:
${message}

---
Submitted via globyskyteksolution.com contact form.
Reply to this email to respond to the sender.
      `.trim(),
      html: `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      body { font-family: Arial, sans-serif; background: #f4f6f9; margin: 0; padding: 20px; }
      .wrap { max-width: 600px; margin: 0 auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,.1); }
      .hdr  { background: #0a2540; padding: 32px; text-align: center; }
      .hdr h1 { color: #fff; margin: 0; font-size: 22px; }
      .hdr p  { color: #93c5fd; margin: 8px 0 0; font-size: 14px; }
      .bdy  { padding: 32px; }
      .row  { margin-bottom: 18px; border-bottom: 1px solid #f0f0f0; padding-bottom: 18px; }
      .row:last-child { border-bottom: none; margin-bottom: 0; }
      .lbl  { font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #6b7280; font-weight: 600; margin-bottom: 5px; }
      .val  { font-size: 15px; color: #1a1a2e; line-height: 1.6; }
      .ftr  { background: #f8fafc; padding: 18px 32px; text-align: center; }
      .ftr p { color: #9ca3af; font-size: 12px; margin: 4px 0; }
      .badge { display:inline-block; background:#dbeafe; color:#1d4ed8; padding:3px 12px; border-radius:20px; font-size:12px; font-weight:600; margin-bottom:20px; }
    </style>
  </head>
  <body>
    <div class="wrap">
      <div class="hdr">
        <div style="width:44px;height:44px;background:#2563eb;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;margin-bottom:12px;">
          <span style="color:#fff;font-weight:bold;font-size:22px;">G</span>
        </div>
        <h1>New Website Inquiry</h1>
        <p>Globyskytek Solutions — Contact Form Submission</p>
      </div>
      <div class="bdy">
        <div style="text-align:center;"><span class="badge">📬 New Inquiry Received</span></div>

        <div class="row">
          <div class="lbl">Full Name</div>
          <div class="val">${escapeHtml(fullName)}</div>
        </div>
        <div class="row">
          <div class="lbl">Email Address</div>
          <div class="val"><a href="mailto:${escapeHtml(email)}" style="color:#2563eb;text-decoration:none;">${escapeHtml(email)}</a></div>
        </div>
        <div class="row">
          <div class="lbl">Phone Number</div>
          <div class="val">${phone ? escapeHtml(phone) : "<span style='color:#9ca3af;font-style:italic;'>Not provided</span>"}</div>
        </div>
        <div class="row">
          <div class="lbl">Service Needed</div>
          <div class="val" style="color:#2563eb;font-weight:600;">${escapeHtml(service)}</div>
        </div>
        <div class="row">
          <div class="lbl">Message</div>
          <div class="val" style="white-space:pre-wrap;background:#f8fafc;padding:14px;border-radius:8px;border-left:3px solid #2563eb;">${escapeHtml(message)}</div>
        </div>
      </div>
      <div class="ftr">
        <p>Submitted via <strong>globyskyteksolution.com</strong></p>
        <p>Hit Reply to respond directly to ${escapeHtml(fullName)}.</p>
      </div>
    </div>
  </body>
</html>
      `,
    });

    // ── 2. Auto-reply → back to the person who submitted ─────────────────────
    await transporter.sendMail({
      from: `"Globyskytek Solutions" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: "We've received your message — Globyskytek Solutions",
      text: `
Hi ${fullName},

Thank you for contacting Globyskytek Solutions. We have received your message and will get back to you soon.

Our team typically responds within 24 hours during business days.

Service you enquired about: ${service}

If you need urgent assistance, email us at support@globyskyteksolution.com.

Best regards,
Globyskytek Solutions Team
Forsyth Park St, Raleigh, NC
      `.trim(),
      html: `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      body { font-family: Arial, sans-serif; background: #f4f6f9; margin: 0; padding: 20px; }
      .wrap { max-width: 600px; margin: 0 auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,.1); }
      .hdr  { background: #0a2540; padding: 32px; text-align: center; }
      .bdy  { padding: 32px; color: #374151; line-height: 1.7; }
      .ftr  { background: #f8fafc; padding: 18px 32px; text-align: center; }
      .ftr p { color: #9ca3af; font-size: 12px; margin: 0; }
    </style>
  </head>
  <body>
    <div class="wrap">
      <div class="hdr">
        <div style="width:44px;height:44px;background:#2563eb;border-radius:8px;display:inline-flex;align-items:center;justify-content:center;margin-bottom:12px;">
          <span style="color:#fff;font-weight:bold;font-size:22px;">G</span>
        </div>
        <h1 style="color:#fff;margin:0;font-size:22px;">Thank You, ${escapeHtml(fullName)}!</h1>
      </div>
      <div class="bdy">
        <p>Thank you for contacting <strong>Globyskytek Solutions</strong>. We have received your message and will get back to you soon.</p>
        <p>Our team typically responds within <strong>24 hours</strong> during business days.</p>
        <p><strong>Service enquired:</strong> <span style="color:#1d4ed8;font-weight:600;">${escapeHtml(service)}</span></p>
        <p>For urgent matters, email us directly at
          <a href="mailto:support@globyskyteksolution.com" style="color:#2563eb;">support@globyskyteksolution.com</a>.
        </p>
        <p style="margin-top:28px;">Best regards,<br/><strong>Globyskytek Solutions Team</strong><br/>Raleigh, NC</p>
      </div>
      <div class="ftr">
        <p>© ${year} Globyskytek Solutions · Forsyth Park St, Raleigh, NC</p>
      </div>
    </div>
  </body>
</html>
      `,
    });

    return NextResponse.json({ success: true }, { status: 200 });

  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

/** Strip HTML special chars to prevent XSS in email body */
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
