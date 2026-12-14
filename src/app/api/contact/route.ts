import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { checkRateLimit } from "@/lib/rate-limit";

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
  subjectContext?: string;
  companyWebsite?: string;
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    const rate = checkRateLimit(ip);
    if (!rate.allowed) {
      const mins = Math.ceil(rate.retryAfterSeconds / 60);
      return NextResponse.json(
        {
          ok: false,
          error: `Too many attempts. Please try again in ${mins} ${mins === 1 ? "minute" : "minutes"}.`,
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as ContactPayload;

    // Honeypot check: silently succeed without sending email
    if (body.companyWebsite && body.companyWebsite.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const name = (body.name || "").trim();
    const email = (body.email || "").trim();
    const trimmedContext = (body.subjectContext || "").trim().slice(0, 120);
    const subjectTag = trimmedContext || "Enquiry";
    const message = (body.message || "").trim();

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { ok: false, error: "Enter a valid name." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
      return NextResponse.json(
        { ok: false, error: "Enter a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 5000) {
      return NextResponse.json(
        {
          ok: false,
          error: "Message should be at least 10 characters.",
        },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL ||
      "Website Contact <onboarding@resend.dev>";

    if (!apiKey || !toEmail) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "The contact form is temporarily unavailable. Please reach out on LinkedIn.",
        },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: email,
      subject: `[${subjectTag}] Message from ${name}`,
      text: [
        ...(trimmedContext ? [`Context: ${subjectTag}`] : []),
        `Name: ${name}`,
        `Email: ${email}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Couldn't send your enquiry right now. Please try again shortly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid submission. Please refresh and try again." },
      { status: 400 }
    );
  }
}
