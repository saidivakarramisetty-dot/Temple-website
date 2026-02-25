import mongoose from 'mongoose';

// 1. Named Export (Notice no "default")
export const connectDB = async () => {
  if (mongoose.connections[0].readyState) return;
  await mongoose.connect(process.env.MONGODB_URI);
};

// 2. Schema Definition
const BookingSchema = new mongoose.Schema({
  devoteeName: { type: String, required: true },
  gotram: String,
  poojaType: String,
  amount: Number,
  status: { type: String, default: 'Pending' },
  paymentId: String,
  createdAt: { type: Date, default: Date.now },
});

// 3. Default Export (The Model)
const Booking = mongoose.models.Booking || mongoose.model('Booking', BookingSchema);
export default Booking;