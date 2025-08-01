const mongoose = require('mongoose')
const dotenv = require('dotenv')
const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.URI)
        console.log(`✅MongoDb connected`);
    }catch(error){
        console.log(`Error ${error.message} `);
        console.log("❌Database connection failed")
    }
}
module.exports = connectDB;