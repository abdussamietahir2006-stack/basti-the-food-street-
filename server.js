
/**
 * BASTI: THE FOOD STREET - BACKEND
 * Technology Stack: Node.js, Express, MongoDB (Mongoose)
 * 
 * Instructions to run:
 * 1. Install dependencies: npm install express mongoose cors dotenv body-parser
 * 2. Set up a MongoDB cluster (Atlas or Local)
 * 3. Run: node server.js
 */

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB Connection
// Replace 'YOUR_MONGODB_URI' with your actual connection string in a .env file
const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/basti_food_street';

mongoose.connect(mongoURI)
  .then(() => console.log('✅ Connected to MongoDB successfully'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

// Reservation Schema
const reservationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: String,
  guests: { type: Number, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  buffetType: { 
    type: String, 
    enum: ['None', 'Iftar', 'Sehri', 'Regular', 'Event', 'High Tea Buffet'],
    default: 'Regular'
  },
  specialRequests: String,
  status: { type: String, enum: ['Pending', 'Confirmed', 'Cancelled'], default: 'Pending' },
  createdAt: { type: Date, default: Date.now }
});

const Reservation = mongoose.model('Reservation', reservationSchema);

// API Routes

// 1. Create a Reservation
app.post('/api/reservations', async (req, res) => {
  try {
    const newReservation = new Reservation(req.body);
    const savedReservation = await newReservation.save();
    res.status(201).json(savedReservation);
  } catch (error) {
    res.status(400).json({ message: 'Error creating reservation', error: error.message });
  }
});

// 2. Get All Reservations (Admin)
app.get('/api/reservations', async (req, res) => {
  try {
    const reservations = await Reservation.find().sort({ createdAt: -1 });
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching reservations' });
  }
});

// 3. Update Reservation Status
app.patch('/api/reservations/:id', async (req, res) => {
  try {
    const updated = await Reservation.findByIdAndUpdate(
      req.params.id, 
      { status: req.body.status },
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: 'Error updating reservation' });
  }
});

// Health Check
app.get('/', (req, res) => res.send('Basti Backend API is running...'));

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
