const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")
const mongoose = require("mongoose")
const authRoutes = require("./routes/auth")

dotenv.config()

const app = express();
app.use(cors())
app.use("api/auth", authRoutes)

mongoose.connect(process.env.MONGOOSE_URL).then(()=>{
    console.log("Connected to MongooDB")
}).catch((err)=>{
    console.error("Error connecting to MongoDB:", err)
})

const PORT = process.env.PORT || 5000;

app.listen(PORT,()=>{
    console.log("Server runing .........." + PORT)
})