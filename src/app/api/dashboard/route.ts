import { NextResponse } from "next/server";
import {
  dashboardStats,
  recentOrders,
  recentApplications,
  products,
  trainings,
  trainers,
} from "@/data/dashboard";

export async function GET() {
  return NextResponse.json({
    success: true,
    data: {
      stats: dashboardStats,
      recentOrders,
      recentApplications,
      products,
      trainings,
      trainers,
    },
  });
}
