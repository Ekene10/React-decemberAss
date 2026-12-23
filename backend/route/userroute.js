const express = require("express")
const userRouter = express.Router()
const {UserSignup} = require("../controller/user.controller")


userRouter.post("/signup", UserSignup)



module.exports = userRouter