const mongoose = require('mongoose');

const aircraftSchema = new mongoose.Schema({
  aircraftModel: {
    type: String,
    required: true,
    maxlength: 100
  },
  registrationNumber: {
    type: String,
    required: true,
    unique: true,
    maxlength: 20
  },
  totalSeats: {
    type: Number,
    required: true
  },
  economySeats: {
    type: Number,
    required: true
  },
  businessSeats: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'maintenance', 'inactive'],
    default: 'active'
  },
  lastMaintenanceDate: {
    type: Date
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Aircraft', aircraftSchema);