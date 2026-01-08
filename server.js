const express = require("express")
const app = express()
const dotenv= require("dotenv")
dotenv.config()
const mongoose = require("mongoose")
app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("database connected "))
.catch((err)=>console.error("my error is:",err))

app.use("/", require("./userRoute"))


const PORT = process.env.PORT
app.listen(PORT,()=> console.log("my server is running on port:",PORT))