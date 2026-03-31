import emailBody from "@/lib/email_body";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const fullName = String(body.fullName ?? "").trim();
    const receiverEmail = String(body.userEmail ?? "").trim();

    if (!fullName || !receiverEmail) {
      return NextResponse.json(
        { error: "Missing required email payload fields" },
        { status: 400 }
      );
    }

    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      return NextResponse.json(
        {
          message:
            "Registration was successful, but email was skipped because SMTP credentials are not configured.",
        },
        { status: 202 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    await transporter.sendMail({
      from: `GDG Constantine <${process.env.SMTP_USER}>`,
      to: receiverEmail,
      subject: "Build with AI Registration Confirmed",
      html: emailBody({ fullName }),
      headers: {
        "X-Entity-Ref-ID": "build-with-ai-registration",
      },
    });

    return NextResponse.json({ message: "Email sent successfully" }, { status: 200 });
  } catch (error) {
    if (error instanceof Error) {
      console.error("Email route error:", error.message);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ error: "Unknown email error" }, { status: 500 });
  }
}
