const express = require("express");

const userRouter = express.Router();

const User = require("../models/userModel.js");

//Sign Up Route

userRouter.post("/register", async (req, res) => {
  try {
    const userExists = await User.findOne({ email: req.body.email });
    if (userExists) {
      res.send({
        success: false,
        message: "User already exists",
      });
    }
    const newUser = await User(req.body);
    await newUser.save();

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: newUser,
    });
  } catch (err) {
    res.status(500).json({ message: err });
  }
});

module.exports = userRouter;