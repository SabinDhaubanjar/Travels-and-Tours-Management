const mongoose = require("mongoose")

const packageSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true
  },

  destination: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  price: {
    type: Number,
    required: true
  },

  duration: {
    type: String,
    required: true
  },

  image: {
    type: String,
    required: true
  },

  availableSeats: {
    type: Number,
    required: true
  }

})

const packageModel = mongoose.model("packages", packageSchema)

module.exports = packageModel