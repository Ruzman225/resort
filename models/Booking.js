const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    guestName: { type: String, required: true },
    email: { type: String, required: true },
    roomType: { type: String, required: true },
    checkInDate: { type: Date, required: true },
    guestsCount: { type: Number, required: true }
});

module.exports = mongoose.model('Booking', bookingSchema);