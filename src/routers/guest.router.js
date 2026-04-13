const router = require("express").Router();
const Guest = require("../models/guest.model.js");
const Event = require("../models/event.model.js");

router.post("/register", async (req, res) => {
  try {
    const { ism, familiya, telefon, eventId } = req.body;

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: "Event topilmadi" });
    }

    const count = await Guest.countDocuments({ eventId });
    if (count >= event.limit) {
      return res.status(400).json({ message: "Event to'lib ketgan, joy qolmagan" });
    }

    const exists = await Guest.findOne({ telefon, eventId });
    if (exists) {
      return res.status(400).json({ message: "Bu raqam bilan allaqachon ro'yxatdan o'tilgan" });
    }

    const guest = new Guest({ ism, familiya, telefon, eventId });
    await guest.save();
    res.status(201).json({ message: "Muvaffaqiyatli ro'yxatdan o'tdingiz!" });
  } catch (e) {
    res.status(500).json({ message: "Xatolik", error: e.message });
  }
});

router.post("/byevent", async (req, res) => {
    try {
      const { eventId } = req.body;
      const guests = await Guest.find({ eventId })
        .populate("eventId", "vaqti") 
        .sort({ createdAt: -1 });
      res.json(guests);
    } catch (e) {
      res.status(500).json({ message: "Xatolik", error: e.message });
    }
  });

module.exports = router;