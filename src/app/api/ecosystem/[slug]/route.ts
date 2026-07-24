import { NextResponse } from "next/server";
import { getBranchBySlug } from "@/data/ecosystem";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const branch = getBranchBySlug(slug);

  if (!branch) {
    return NextResponse.json(
      { success: false, message: "Branch not found" },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    data: branch,
  });
}
