import { NextResponse } from "next/server";
import { galleryItems, videoItems, eventHighlights } from "@/data/gallery";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");

  if (type === "video") {
    return NextResponse.json({ success: true, count: videoItems.length, data: videoItems });
  }
  if (type === "events") {
    return NextResponse.json({ success: true, count: eventHighlights.length, data: eventHighlights });
  }

  return NextResponse.json({
    success: true,
    data: {
      photos: galleryItems,
      videos: videoItems,
      events: eventHighlights,
    },
  });
}
