const mongoose = require('mongoose');
const Passenger = require('./models/Passenger');
const Flight = require('./models/Flight');

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/pia_airline', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Test creating a passenger
async function testPassenger() {
  try {
    const passenger = await Passenger.create({
      cnic: '12345-1234567-1',
      username: 'ali123',
      password: 'password123',
      firstName: 'Ali',
      lastName: 'Ahmed',
      phone: '03001234567',
      email: 'ali@example.com'
    });
    console.log('✅ Passenger created:', passenger);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

testPassenger();