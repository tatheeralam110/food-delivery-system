import express from "express"
import cors from "cors"
import { connectDB } from "./config/db.js"
import foodRouter from "./routes/foodRoute.js"
import userRouter from "./routes/userRoute.js"
import 'dotenv/config'
import cartRouter from "./routes/cartRoute.js"
import orderRouter from "./routes/orderRoute.js"


process.on("uncaughtException", err => {
  console.error("CRASH:", err);
});
//app config
const app = express()
const port = 4000

//middleware
app.use(express.json())
app.use(cors())

//db connection
connectDB();

//api endpoints
app.use("/api/food",foodRouter)
app.use("/images",express.static('uploads'))
app.use("/api/user",userRouter)
app.use("/api/cart",cartRouter)
app.use("/api/orders",orderRouter) //i changed for sometime


app.get("/",(req,res)=>{
    res.send("API Working")
})
app.listen(port,()=>{
    console.log(`Server Started on http://localhost:${port}`)

})

//mongodb+srv://atlas-sample-dataset-load-67de81fede83b71aa935a92b:<db_password>@cluster0.nkquh.mongodb.net/?

//mongodb+srv://greatstack:33858627@cluster0.oblem.mongodb.net/?
// mongodb+srv://greatstack:33858627@cluster0.xzqtrdg.mongodb.net/?