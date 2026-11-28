const hotelModel = require("../models/hotel.models")
const uploadImage = require("../services/storage.service")

async function hotelUpload(req, res){

  const { name, location, pricePerNight, description, image, availableRooms } = req.body

  const result = await uploadImage(req.file.buffer)

  const hotel = await hotelModel.create({
    name, 
    location, 
    pricePerNight, 
    description, 
    image: result.url, 
    availableRooms
  })

  res.status(201).json({
    message: "Hotel Created Sucessfully",
    hotel
  })

}

async function getHotels(req, res){

  const hotels = await hotelModel.find()

  res.status(200).json({
    message: "Hotel fetched Successfully",
    hotels
  })

}

module.exports = { hotelUpload, getHotels }