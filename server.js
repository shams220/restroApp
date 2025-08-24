const dotenv  = require('dotenv');
dotenv.config();
const express = require('express');
const app = express();
const connectDB = require('./config/db');
const r = require('./routes/userRoute');
app.use(express.json());
connectDB();

const port = process.env.PORT || 3000;
app.get('/',(req, res)=>{
    res.send("severs is running")
})

app.use('/api/v1/user',r);
app.listen(port,()=>{
    console.log(`server is running on ${port}`);
})

