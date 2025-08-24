const express = require("express");
const dotenv = require('dotenv')
const jwt = require("jsonwebtoken");
const auth = async (req, res, next) => {
  try {
    const userToken = req.headers['authorization'].split(" ")[1];
    if (!userToken) {
      //not token
      return res.status(400).send({
        success: false,
        messsage: "User authentication failed",
      });
    }
    jwt.verify(userToken, process.env.key, (err, decode) => {
      console.log(decode);
      return res.status(200).send({
        success: true,
        message: "Authentcation Done✅",
        decode,
      });
    });
  } catch (error) {
    return res.status(500).send({
        succes:false,
        message:"Error while Authenticating User"
    })
  }
};
module.exports = {auth};
