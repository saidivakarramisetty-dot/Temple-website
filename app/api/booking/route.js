// src/app/api/booking/route.js
import connectDB from '../../lib/db';
import Booking from '../../../lib/models/Booking';
import Razorpay from 'razorpay';
import { NextResponse } from 'next/server';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

export async function POST(req) {
  await connectDB();
  const { devoteeName, gotram, poojaType, amount } = await req.json();

  // 1. Create Order in Razorpay
  const order = await razorpay.orders.create({
    amount: amount * 100, // Razorpay works in paise
    currency: "INR",
    receipt: `receipt_${Date.now()}`,
  });

  // 2. Save Pending Booking to MongoDB
  const newBooking = await Booking.create({
    devoteeName, gotram, poojaType, amount,
    paymentId: order.id
  });

  return NextResponse.json({ orderId: order.id, bookingId: newBooking._id });
}