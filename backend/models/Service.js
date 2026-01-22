const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  serviceName: {
    type: String,
    required: true,
    maxlength: 255
  },
  description: {
    type: String
  },
  basePrice: {
    type: Number
  },
  serviceType: {
    type: String,
    enum: ['meal', 'baggage', 'seat-upgrade', 'lounge-access', 'wifi', 'priority-boarding', 'other'],
    maxlength: 50
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Service', serviceSchema);
