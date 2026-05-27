import express from "express"
import connectDB from "./database/db.js"
import 'dotenv/config'
import userRouter from "./routes/userRoute.js"
import { allUser, register, verifyOTP } from "./controller/userController.js"
import { verify } from "./controller/userController.js"
import { reVerify } from "./controller/userController.js"
import { login } from "./controller/userController.js"
import { isAdmin, isAuthenticated } from "./middleware/isAuthenticated.js"
import { logout } from "./controller/userController.js"
import { forgotPassword } from "./controller/userController.js"
import { changePassword } from "./controller/userController.js"
import cors from 'cors'
const app=express()
const PORT=process.env.PORT
app.get("/",(req,res)=>{
  res.send("Everything is working fine")
})
app.use(cors())
app.use(express.json())
app.use('/api/v1/user',userRouter)

app.listen(PORT,()=>{
  connectDB();
  console.log("Everything is Working Fine")
})

app.post("/register",register)
app.post("/verify",verify)
app.post("/reVerify",reVerify)
app.post("/login",login)
app.post("/logout",isAuthenticated,logout)
app.post("/forgotPassword",forgotPassword)
app.post("/verifyOTP/:email",verifyOTP)
app.post("/changePassword/:email",changePassword)
app.get("/all-user",isAuthenticated,isAdmin,allUser)
app.get("/get-user/:userId",allUser)
