const mongoose = require("mongoose")

const hotelSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  location: {
    type: String,
    required: true
  },

  pricePerNight: {
    type: Number,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  image: {
    type: String,
    required: true
  },

  availableRooms: {
    type: Number,
    required: true
  }

})

const hotelModel = mongoose.model("hotels", hotelSchema)

module.exports = hotelModel