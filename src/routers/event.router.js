const express = require("express");
const Event = require("../models/event.model.js");
const router = express.Router();
router.post("/addevent", async (req, res) => {
  const { nomi, vaqti, limit, lokatsiya } = req.body;
  if (!nomi || !vaqti || !limit || !lokatsiya) {
    return res.status(400).json({
      message: "Iltimos barcha inputlar to'ldiring",
    });
  }

  const mavjudEvent = await Event.findOne({
    nomi: nomi,
    vaqti: vaqti,
    limit: limit,
    lokatsiya: lokatsiya,
  });

  if (mavjudEvent) {
    return res.status(400).json({
      message: "Bunday event bor",
    });
  }

  const yangiEvent = new Event({
    nomi: nomi,
    vaqti: vaqti,
    limit: limit,
    lokatsiya: lokatsiya,
  });

  await yangiEvent.save();

  res.status(201).json({
    message: "Event qo'shildi",
  });
});

router.get("/getevents", async (req, res) => {
  const events = await Event.find()
  res.status(200).json(events)
})

module.exports = router;