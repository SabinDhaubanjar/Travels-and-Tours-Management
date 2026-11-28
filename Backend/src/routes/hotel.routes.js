const express = require("express")
const multer = require("multer")
const hotelController = require("../controllers/hotel.controller")

const router = express.Router()

const upload = multer({storage: multer.memoryStorage()})

router.post("/uploadHotel", upload.single("image") ,hotelController.hotelUpload)
router.get("/allHotels", hotelController.getHotels)

module.exports = router