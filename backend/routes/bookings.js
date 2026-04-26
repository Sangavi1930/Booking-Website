const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");

router.post("/", async (req, res) => {
    try {
        console.log("Booking data received:", req.body);

        const booking = new Booking(req.body);
        await booking.save();

        console.log("✅ Booking SAVED to DB"); 

        res.status(200).json({ message: "Booking successful" });

    } catch (err) {
        console.error("❌ BOOKING ERROR:", err);
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;