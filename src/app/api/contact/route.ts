import { Resend } from "resend";
import { NextResponse } from "next/server";

// Fallback to avoid breaking if RESEND_API_KEY environment variable is not defined locally yet
const resendApiKey = process.env.RESEND_API_KEY;
const resend = resendApiKey ? new Resend(resendApiKey) : null;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // Server-side validation
    if (!name || name.trim().length < 2) {
      return NextResponse.json(
        { error: "Name must be at least 2 characters long." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!message || message.trim().length < 10) {
      return NextResponse.json(
        { error: "Message must be at least 10 characters long." },
        { status: 400 }
      );
    }

    // If API key is not configured, fall back to mock logging (great for local dev/testing)
    if (!resend) {
      console.warn("RESEND_API_KEY is not defined. Logging message locally instead:");
      console.log("Contact Submission:", { name, email, message });
      return NextResponse.json(
        { success: true, message: "Message simulated successfully!" },
        { status: 200 }
      );
    }

    // Send email using Resend
    // Resend free tier allows sending from onboarding@resend.dev to your registered email address
    const { data, error } = await resend.emails.send({
      from: "Portfolio Contact <contact@titasghosh.com>",
      to: "hello@titasghosh.com", // Replace with your target recipient email
      replyTo: email,
      subject: `New Portfolio Message from ${name}`,
      text: `You have received a new message from your portfolio contact widget:

Name: ${name}
Email: ${email}

Message:
${message}`,
    });

    if (error) {
      console.error("Resend delivery failed:", error);
      return NextResponse.json(
        { error: "Failed to send email message." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Thank you! Your message has been received." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing contact submission:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
