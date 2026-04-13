const mongoose = require("mongoose");

const guestSchema = new mongoose.Schema(
  {
    ism: { type: String, required: true },
    familiya: { type: String, required: true },
    telefon: { type: String, required: true },
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
  },
);

const Guest = mongoose.model("Guest", guestSchema);
module.exports = Guest;