const mongoose = require('mongoose');

const passengerSchema = new mongoose.Schema({
  cnic: {
    type: String,
    required: true,
    unique: true,
    maxlength: 15
  },
  username: {
    type: String,
    required: true,
    unique: true,
    maxlength: 50
  },
  password: {
    type: String,
    required: true,
    maxlength: 255
  },
  firstName: {
    type: String,
    required: true,
    maxlength: 50
  },
  lastName: {
    type: String,
    required: true,
    maxlength: 50
  },
  phone: {
    type: String,
    required: true,
    maxlength: 15
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    maxlength: 100
  },
  passportNumber: {
    type: String,
    maxlength: 20
  },
  dateOfBirth: {
    type: Date
  },
  role: {
    type: String,
    required: true,
    default: 'passenger',
    maxlength: 50
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Passenger', passengerSchema);