const mongoose = require('mongoose');

const paymentTransactionSchema = new mongoose.Schema({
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
  paymentDate: {
    type: Date,
    default: Date.now,
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  paymentMethod: {
    type: String,
    enum: ['credit-card', 'debit-card', 'paypal', 'bank-transfer', 'cash', 'points'],
    required: true,
    maxlength: 50
  },
  paymentStatus: {
    type: String,
    enum: ['completed', 'pending', 'failed', 'refunded'],
    default: 'completed'
  },
  transactionReference: {
    type: String,
    maxlength: 100
  }
}, {
  timestamps: true
});

paymentTransactionSchema.index({ paymentDate: 1 });
paymentTransactionSchema.index({ passenger: 1 });

module.exports = mongoose.model('PaymentTransaction', paymentTransactionSchema);