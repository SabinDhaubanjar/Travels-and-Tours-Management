const userModel = require("../models/users.model")

async function registerUser(req, res) {

  const { name, email, password, role } = req.body

  const isUserAlreadyExists = await userModel.findOne({
    email
  })

  if (isUserAlreadyExists) {
    return res.status(409).json({
      message: "User already exists"
    })
  }

  const user = await userModel.create({
    name,
    email,
    password,
    role
  })

  res.status(201).json({
    message: "User created successfully",
    user
  })

}

async function loginUser(req, res) {

  const { email, password } = req.body;

  const user = await userModel.findOne({
    email
  })

  if (!user) {
    return res.status(401).json({
      message: "Invalid email or password"
    })
  }

  if (password !== user.password) {
    return res.status(401).json({
      message: "Invalid email or password"
    })
  }

  const sessionID = true;

  res.cookie("sessionId",sessionID);

  res.status(200).json({
    message: "Login Successful",
    user
  })

}

module.exports = { registerUser, loginUser }