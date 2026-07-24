import { NextResponse } from "next/server";

interface VolunteerSubmission {
  name: string;
  email: string;
  phone: string;
  area: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body: VolunteerSubmission = await request.json();

    if (!body.name || !body.email || !body.phone || !body.area) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    const submission = {
      id: `VOL-${Date.now()}`,
      ...body,
      status: "Pending",
      receivedAt: new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      message: "Volunteer application submitted successfully!",
      data: submission,
    });
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request body" },
      { status: 400 }
    );
  }
}
