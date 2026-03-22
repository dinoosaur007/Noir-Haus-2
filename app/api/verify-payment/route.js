import crypto from "crypto";
import { NextResponse } from "next/server";
import { createBooking } from "@/lib/supabase";

export async function POST(request) {
  try {
    const body = await request.json();
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, booking } = body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json({ error: "Incomplete payment verification payload." }, { status: 400 });
    }

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || "")
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return NextResponse.json({ error: "Payment signature verification failed." }, { status: 400 });
    }

    const bookingPayload = {
      guest_name: booking?.name,
      guest_email: booking?.email,
      guest_phone: booking?.phone,
      check_in: booking?.checkIn,
      check_out: booking?.checkOut,
      guest_count: Number(booking?.guests || 1),
      nights: Number(booking?.nights || 1),
      subtotal: Number(booking?.subtotal || 0),
      taxes: Number(booking?.taxes || 0),
      total_amount: Number(booking?.total || 0),
      status: "paid",
      razorpay_order_id,
      razorpay_payment_id
    };

    const savedBooking = await createBooking(bookingPayload);

    return NextResponse.json({
      success: true,
      bookingId: savedBooking?.id || savedBooking?.booking_id || razorpay_payment_id
    });
  } catch (error) {
    return NextResponse.json(
      { error: error.message || "Payment verified, but booking storage failed." },
      { status: 500 }
    );
  }
}
