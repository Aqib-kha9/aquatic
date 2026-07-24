import { NextResponse } from "next/server";
import { company, services, impactHighlights } from "@/data/company";

export async function GET() {
  return NextResponse.json({
    success: true,
    data: {
      company,
      services,
      impactHighlights,
    },
  });
}
