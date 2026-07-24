import { NextResponse } from "next/server";

interface ContactSubmission {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export async function POST(request: Request) {
  try {
    const body: ContactSubmission = await request.json();

    // Validate required fields
    if (!body.name || !body.email || !body.phone || !body.message) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { success: false, message: "Invalid email format" },
        { status: 400 }
      );
    }

    // Mock: In production, save to database and send email notification
    const submission = {
      id: `CONTACT-${Date.now()}`,
      ...body,
      status: "Pending",
      receivedAt: new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      message: "Contact form submitted successfully. We'll get back to you within 24 hours.",
      data: submission,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request body" },
      { status: 400 }
    );
  }
}

export async function GET() {
  // Mock contact submissions for admin
  return NextResponse.json({
    success: true,
    count: 3,
    data: [
      { id: "CONTACT-001", name: "Rajesh Kumar", email: "rajesh@example.com", subject: "Product Information", status: "Reviewed", date: "2026-07-22" },
      { id: "CONTACT-002", name: "Priya Sharma", email: "priya@example.com", subject: "Training Programs", status: "Pending", date: "2026-07-21" },
      { id: "CONTACT-003", name: "Mohammed Ali", email: "ali@example.com", subject: "Franchise Opportunity", status: "Pending", date: "2026-07-20" },
    ],
  });
}
