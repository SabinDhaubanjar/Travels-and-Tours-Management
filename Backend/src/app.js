const express = require("express")
const cors = require("cors")
const authRouter = require("./routes/auth.routes")
const packageRouter = require("./routes/package.routes")
const hotelRouter = require("./routes/hotel.routes")

const app = express()
app.use(cors())
app.use(express.json())

app.use("/api/auth", authRouter)
app.use("/api/package", packageRouter)
app.use("/api/hotel", hotelRouter)

module.exports = app