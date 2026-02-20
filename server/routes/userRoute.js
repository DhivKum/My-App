const express = require("express");

const userRouter = express.Router();

const bcrypt = require('bcrypt');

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

    //hash the password
    const salt = await bcrypt.genSalt(10);
    const hashPwd = bcrypt.hashSync(req.body.password, salt)
    req.body.password = hashPwd;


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

//Login Api

userRouter.post('/login', async (req, res) => {
  try{
    // check if user exists
    const user = await User.findOne({email : req.body.email})
    if(!user)
    {
      res.send({
        success : false, 
        message : "User not registered. Please register"
      })
    }

    //check for the correct password
    const validPwd = await bcrypt.compare(req.body.password, user.password)
    if(!validPwd)
    {
      res.send({
        success : false,
        message : "Sorry! Incorrect Password entered."
      })
    }
    res.send({
      success : true,
      message : "User Logged in successfully!"
    })
  }
  catch(err)
  {
    console.log("Login failed ", err)
    res.status(500).json({message : 'Error in Logging in!'})
  }
})

module.exports = userRouter;