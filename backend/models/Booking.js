const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
    type: String,
    name: String,
    movie: String,
    route: String,
    concert: String,
    venue: String,
    time: String,
    date: String,
    price: Number
}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);