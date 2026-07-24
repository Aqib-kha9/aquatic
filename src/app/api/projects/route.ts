import { NextResponse } from "next/server";
import { projects } from "@/data/projects";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const category = searchParams.get("category");

  let filtered = projects;

  if (status) {
    filtered = filtered.filter((p) => p.status.toLowerCase() === status.toLowerCase());
  }
  if (category) {
    filtered = filtered.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }

  return NextResponse.json({
    success: true,
    count: filtered.length,
    data: filtered,
  });
}
