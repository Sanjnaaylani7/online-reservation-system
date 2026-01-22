const mongoose = require('mongoose');

const bookingDetailSchema = new mongoose.Schema({
  booking: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking',
    required: true
  },
  passenger: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Passenger',
    required: true
  },
  flight: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Flight',
    required: true
  },
  seatNumber: {
    type: String,
    maxlength: 10
  },
  seatClass: {
    type: String,
    enum: ['economy', 'business', 'first'],
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  baggageAllowance: {
    type: Number,
    default: 20
  },
  specialRequests: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('BookingDetail', bookingDetailSchema);