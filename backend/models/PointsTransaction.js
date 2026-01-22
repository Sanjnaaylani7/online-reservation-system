const mongoose = require('mongoose');

const pointsTransactionSchema = new mongoose.Schema({
  loyaltyAccount: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'LoyaltyPoints',
    required: true
  },
  passenger: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Passenger',
    required: true
  },
  transactionDate: {
    type: Date,
    default: Date.now,
    required: true
  },
  pointsChange: {
    type: Number,
    required: true
  },
  transactionType: {
    type: String,
    enum: ['earned', 'redeemed', 'expired', 'bonus', 'adjustment'],
    required: true,
    maxlength: 50
  },
  description: {
    type: String
  }
}, {
  timestamps: true
});

pointsTransactionSchema.index({ transactionDate: 1 });

module.exports = mongoose.model('PointsTransaction', pointsTransactionSchema);