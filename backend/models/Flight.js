const mongoose = require('mongoose');

const flightSchema = new mongoose.Schema({
  flightNumber: {
    type: String,
    required: true,
    unique: true,
    maxlength: 10
  },
  aircraft: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Aircraft',
    required: true
  },
  departureAirport: {
    type: String,
    required: true,
    maxlength: 100
  },
  arrivalAirport: {
    type: String,
    required: true,
    maxlength: 100
  },
  departureTime: {
    type: Date,
    required: true
  },
  arrivalTime: {
    type: Date,
    required: true
  },
  basePrice: {
    type: Number,
    required: true
  },
  availableSeats: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['scheduled', 'boarding', 'departed', 'arrived', 'cancelled', 'delayed'],
    default: 'scheduled'
  }
}, {
  timestamps: true
});

flightSchema.index({ departureTime: 1 });

module.exports = mongoose.model('Flight', flightSchema);