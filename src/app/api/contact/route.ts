import { NextRequest, NextResponse } from "next/server";

const ALLOWED_SUBJECTS = [
  "general",
  "order",
  "wholesale",
  "subscription",
  "farm-tour",
  "other",
];

function isValidEmail(email: string): boolean {
  // Use a simple structural check to avoid ReDoS-prone regex backtracking
  const atIndex = email.indexOf("@");
  if (atIndex < 1) return false;
  const local = email.slice(0, atIndex);
  const domain = email.slice(atIndex + 1);
  if (!local || !domain) return false;
  const dotIndex = domain.lastIndexOf(".");
  return dotIndex > 0 && dotIndex < domain.length - 1;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // Validation
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { error: "Please provide a valid name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!email || typeof email !== "string" || !isValidEmail(email.trim())) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!subject || !ALLOWED_SUBJECTS.includes(subject)) {
      return NextResponse.json(
        { error: "Please select a valid subject." },
        { status: 400 }
      );
    }

    if (!message || typeof message !== "string" || message.trim().length < 10) {
      return NextResponse.json(
        { error: "Please provide a message (at least 10 characters)." },
        { status: 400 }
      );
    }

    // In a production environment you would send an email here using
    // a service like Resend, SendGrid, or Nodemailer. For now we log
    // and return a success response.
    console.log("Contact form submission:", {
      name: name.trim(),
      email: email.trim(),
      subject,
      message: message.trim(),
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(
      { success: true, message: "Message received. We will be in touch soon!" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again later." },
      { status: 500 }
    );
  }
}
