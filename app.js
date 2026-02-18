const express = require('express');
const mongoose = require('mongoose');
const dotenv = require ('dotenv');
const routes = require("./server/routes/authRouter");

dotenv.config();

const app=express()

app.use(express.json());

mongoose.connect(process.env.MONGO_URI)

app.use('/',routes);


app.listen(5000,()=>{
  console.log('Server is running on http://localhost:5000')
})