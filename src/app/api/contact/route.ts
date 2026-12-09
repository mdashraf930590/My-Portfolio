import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export async function POST(req: Request) {
  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { delivered: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const subject = (body.subject ?? "").trim();
  const message = (body.message ?? "").trim();

  if (name.length < 2) {
    return NextResponse.json(
      { delivered: false, message: "Name must be at least 2 characters." },
      { status: 400 }
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { delivered: false, message: "Please provide a valid email address." },
      { status: 400 }
    );
  }
  if (subject.length < 3 || message.length < 10) {
    return NextResponse.json(
      {
        delivered: false,
        message: "Subject and message (min 10 chars) are required.",
      },
      { status: 400 }
    );
  }

  // Genuine delivery via Resend if configured
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const recipient = process.env.CONTACT_RECIPIENT_EMAIL || "mdashraf9723@gmail.com";
    const fromEmail = process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipient],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `From: ${name} (${email})\n\n${message}`,
      }),
    });

    if (!resendRes.ok) {
      return NextResponse.json(
        {
          delivered: false,
          configured: true,
          message: "Email relay returned an error. Please email directly instead.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      delivered: true,
      configured: true,
      message: "Thank you — your message was delivered to Md Ashraf.",
    });
  }

  // Genuine delivery via Formspree if configured
  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;
  if (formspreeEndpoint) {
    const fsRes = await fetch(formspreeEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ name, email, subject, message }),
    });

    if (!fsRes.ok) {
      return NextResponse.json(
        {
          delivered: false,
          configured: true,
          message: "Form relay failed. Please use the direct email link instead.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      delivered: true,
      configured: true,
      message: "Thank you — your message was delivered to Md Ashraf.",
    });
  }

  // Honest fallback: never fake email delivery when no relay credentials are set
  return NextResponse.json(
    {
      delivered: false,
      configured: false,
      message:
        "Automated email relay is not configured on this server (RESEND_API_KEY / FORMSPREE_ENDPOINT unset). Use the pre-filled email button below to send directly from your mail client.",
    },
    { status: 501 }
  );
}
