import express from "express";
import {register} from "../controller/userController.js"
import { allUser, verifyOTP } from "../controller/userController.js"
import { verify } from "../controller/userController.js"
import { reVerify } from "../controller/userController.js"
import { login } from "../controller/userController.js"
import { isAdmin, isAuthenticated } from "../middleware/isAuthenticated.js"
import { logout } from "../controller/userController.js"
import { forgotPassword } from "../controller/userController.js"
import { changePassword } from "../controller/userController.js"
const router=express.Router()

router.post("/register",register)
router.post("/verify",verify)
router.post("/reVerify",reVerify)
router.post("/login",login)
router.post("/logout",isAuthenticated,logout)
router.post("/forgotPassword",forgotPassword)
router.post("/verifyOTP/:email",verifyOTP)
router.post("/changePassword/:email",changePassword)
router.get("/all-user",isAuthenticated,isAdmin,allUser)
router.get("/get-user/:userId",allUser)


export default router