const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const User = require("../models/user");
const register = async (req, res) => {
  // console.log('register route and controller working fine')
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(400).send({
        success: false,
        message: "please enter all the details",
      });
    }
    const registered = await User.findOne({ email });
    if (registered) {
      return res.status(400).send({
        success: false,
        message: "User already registerd with the Email",
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
      email,
      username,
      password: hashedPassword,
    });
    const result = await user.save();

    return res.status(200).send({
      success: true,
      message: "User Registered Succesfully",
      result,
    });
  } catch (error) {
    console.log(`Error: ${error.message}`);
    return res.status(500).send({
      success: false,
      message: "some Error from the backend",
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).send({
        success: false,
        message: "Please enter all the details",
      });
    }
    const registered = await User.findOne({email});
    if(!registered){
        return res.status(400).send({
            success:false,message:"Please Rgister first"
        })
    }
    const isMatch = await bcrypt.compare(password,registered.password);
    if(!isMatch){
        return res.status(400).send({
            success:false,
            message:"incorrect password"
        })
    }
    const token = await jwt.sign({userID:registered._id},process.env.key,{expiresIn:"1d"})
    return res.status(200).send({
        success:true,
        message:"Login succesfully",
        token
    })
  } catch (error) {
    console.log("Error:"+error.message);
    return res.status(400).send({
        success:false,
        message:'Issue while loging in from the backend side'
    })
  }
};
module.exports = { register ,login};
