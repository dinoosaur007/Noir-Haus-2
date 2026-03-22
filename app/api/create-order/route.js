import { NextResponse } from "next/server";
import Razorpay from "razorpay";

export async function POST(request) {
  try {
    const body = await request.json();
    const { amount, currency = "INR", receipt, notes } = body;

    if (!amount || Number(amount) <= 0) {
      return NextResponse.json({ error: "A valid booking amount is required." }, { status: 400 });
    }

    if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
      return NextResponse.json(
        { error: "Razorpay credentials are missing. Add them to your environment variables." },
        { status: 500 }
      );
    }

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET
    });

    const order = await razorpay.orders.create({
      amount: Math.round(Number(amount)),
      currency,
      receipt: receipt || `noir_${Date.now()}`,
      notes
    });

    return NextResponse.json({ order });
  } catch (error) {
    return NextResponse.json(
      { error: error.message || "Unable to create payment order right now." },
      { status: 500 }
    );
  }
}
