const mongoose = require("mongoose");

const eventModel = new mongoose.Schema({
  nomi: {
    type: String,
    required: true,
    unique: true,
  },
  vaqti: {
    type: String,
    default: Date.now(),
    required: true,
    unique: true,
  },
  limit: {
    type: Number,
    default: 2,
    required: true,
  },
  lokatsiya: {
    type: String,
    default: "Toshkent shahar",
    requird: true,
    unique: true,
  },
});

const Event = mongoose.model('Event', eventModel)
module.exports = Event;