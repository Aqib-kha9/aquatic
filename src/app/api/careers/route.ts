import { NextResponse } from "next/server";
import { internships, jobRoles } from "@/data/careers";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");

  if (type === "internships") {
    return NextResponse.json({ success: true, count: internships.length, data: internships });
  }
  if (type === "jobs") {
    return NextResponse.json({ success: true, count: jobRoles.length, data: jobRoles });
  }

  return NextResponse.json({
    success: true,
    data: {
      internships,
      jobs: jobRoles,
    },
  });
}
