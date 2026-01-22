const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    maxlength: 50
  },
  cnic: {
    type: String,
    required: true,
    unique: true,
    maxlength: 15
  },
  phone: {
    type: String,
    required: true,
    maxlength: 15
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
    maxlength: 100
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
  position: {
    type: String,
    required: true,
    maxlength: 50
  },
  department: {
    type: String,
    maxlength: 50
  },
  hireDate: {
    type: Date,
    default: Date.now
  },
  isManager: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Employee', employeeSchema);