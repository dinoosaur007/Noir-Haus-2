import { NextResponse } from "next/server";
import { listBookings } from "@/lib/supabase";

export async function GET(request) {
  const adminKey = request.headers.get("x-admin-key");

  if (!process.env.ADMIN_DASHBOARD_KEY || adminKey !== process.env.ADMIN_DASHBOARD_KEY) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const bookings = await listBookings();
    return NextResponse.json({ bookings });
  } catch (error) {
    return NextResponse.json({ error: error.message || "Unable to fetch bookings." }, { status: 500 });
  }
}
