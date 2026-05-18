const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
    fullname: String,
    email: String,
    travelers: Number,
    dep_date: Date,
    suit_color: String,
    travelClass: String,
    addons: [String], // Array to store multiple checkboxes
    zone: String,
    diet: [String],   // Array for dietary restrictions
    passportPath: String, // Stores the file path of the uploaded image
    bookingDate: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Booking', BookingSchema);