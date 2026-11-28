const express = require("express")
const multer = require("multer")
const packageController = require("../controllers/package.controller")

const router = express.Router()

const upload = multer({storage: multer.memoryStorage()})

router.post("/uploadPackage", upload.single("image") ,packageController.packageUpload)
router.get("/allPackages", packageController.getPackages)

module.exports = router