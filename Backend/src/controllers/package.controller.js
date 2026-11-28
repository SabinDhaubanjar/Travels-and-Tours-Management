const packageModel = require("../models/packages.models")
const uploadImage = require("../services/storage.service")

async function packageUpload(req, res){

  const { title, destination, description, price, duration, image, availableSeats } = req.body

  const result = await uploadImage(req.file.buffer)

  const package = await packageModel.create({
    title,
    destination,
    description,
    price,
    duration,
    image: result.url,
    availableSeats
  })

  res.status(201).json({
    message: "Package Created Sucessfully",
    package
  })

}

async function getPackages(req, res){

  const packages = await packageModel.find()

  res.status(200).json({
    message: "Package fetched Successfully",
    packages
  })

}

module.exports = { packageUpload, getPackages }