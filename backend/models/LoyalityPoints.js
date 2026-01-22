const mongoose = require('mongoose');

const loyaltyPointsSchema = new mongoose.Schema({
  passenger: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Passenger',
    required: true,
    unique: true
  },
  pointsBalance: {
    type: Number,
    default: 0,
    required: true
  },
  membershipTier: {
    type: String,
    enum: ['silver', 'gold', 'platinum', 'diamond'],
    default: 'silver'
  },
  joinDate: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('LoyaltyPoints', loyaltyPointsSchema);