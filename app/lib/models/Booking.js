import mongoose from 'mongoose';

const BookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Links to your User model
    required: true,
  },
  service: {
    type: String,
    required: [true, 'Please specify the service being booked'],
  },
  bookingDate: {
    type: Date,
    required: [true, 'Please pick a date'],
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled', 'completed'],
    default: 'pending',
  },
  totalPrice: {
    type: Number,
    required: true,
    default: 0,
  },
  notes: {
    type: String,
    trim: true,
  }
}, {
  timestamps: true, // Automatically creates createdAt and updatedAt fields
});

// Prevents re-compiling the model if it already exists (important for Next.js)
const Booking = mongoose.models.Booking || mongoose.model('Booking', BookingSchema);

export default Booking;