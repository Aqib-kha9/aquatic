import { NextResponse } from "next/server";
import { branches } from "@/data/ecosystem";

export async function GET() {
  return NextResponse.json({
    success: true,
    count: branches.length,
    data: branches,
  });
}
