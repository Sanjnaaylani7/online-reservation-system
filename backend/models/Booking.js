const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  passenger: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Passenger',
    required: true
  },
  bookingDate: {
    type: Date,
    default: Date.now,
    required: true
  },
  totalPrice: {
    type: Number,
    required: true
  },
  bookingStatus: {
    type: String,
    enum: ['confirmed', 'pending', 'cancelled', 'completed'],
    default: 'confirmed'
  },
  paymentMethod: {
    type: String,
    maxlength: 50
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Booking', bookingSchema);
