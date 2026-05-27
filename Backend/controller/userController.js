import {User} from "../models/userModel.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { verifyEmail } from "../EmailVerificatiion/verifyEmail.js";
import { session } from "../models/sessionModel.js";
import {sendOTPmail} from "../EmailVerificatiion/sendOTPmail.js"
export const register=async(req,res)=>{
  console.log("Register route hit")
  try{
    const {firstName,lastName,email,password}=req.body;
    if(!firstName|| !lastName || !email || !password){
      res.status(400).json({
        success:false,
        message:'All fiels are required'
      })
    }
    const user=await User.findOne({email});
    if(user){
      res.status(400).json({
        sucess:false,
        message:"User already exists"
      })
    }
    const hashedPassword=await bcrypt.hash(password,10)
    const newUser=await User.create({
      firstName,
      lastName,
      email,
      password:hashedPassword
    })
    await newUser.save()
    const token=jwt.sign({id:newUser._id},process.env.SECRET_KEY,{expiresIn:'10m'})
    verifyEmail(token,email);
    newUser.token=token;
    return res.status(200).json({
      success:true,
      message:"User registered successfully",
      user:newUser
    })
  }
  catch(error){
    res.status(500).json({
      success:false,
      message:error.message
    })
  }
}
export const verify=async(req,res)=>{
  try{
    const authHeader=req.headers.authorization
    if(!authHeader || !authHeader.startsWith("Bearer ")){
      res.status(400).json({
        success:false,
        message:"Authentication Token is missing or invalid"
      })
    }
    const token=authHeader.split(" ")[1]
    let decoded
    try{
      decoded=jwt.verify(token,process.env.SECRET_KEY)
    }
    catch(error){
      if(error.name=='TokenExpiredError'){
        return res.status(400).json({
          success:false,
          message:"Token expired"
        })
      }
      return res.status(400).json({
        success:false,
        message:"Token Verfication Failed"
      })
    }
    const user=await User.findById(decoded.id)
    if(!user){
      return res.status(400).json({
        success:false,
        message:'User not found'
      })
    }
    user.token=null 
    user.isVerified=true
    await user.save()
    return res.status(200).json({
      success:true,
      message:"Email verified successfully"
    })
  }
  catch(error){
    res.status(500).json({
      success:false,
      message:error.message
    })
  }
}

export const reVerify=async(req,res)=>{
  try{
    const{email}=req.body
    const user=await User.findOne({email})
    if(!user){
      return res.status(400).json({
        success:false,
        message:"User Not Found"
      })
    }
    const token=jwt.sign({id:user_id},process.env.SECRET_KEY,{expiresIn:'10m'})
    verifyEmail(token,email)
    user.token=token
    await user.save()
    return res.status(200).json({
      success:true,
      message:"Verification Mail sent successfully"
    })
  }
  catch(error){
    return res.status(500).json({
      success:false,
      message:error.message
    })
  }
}

export const login=async(req,res)=>{
  try{
    const {email,password}=req.body;
    if(!email || !password){
      return res.status(400).json({
        success:false,
        message:"All fields are required"
      })
    }
    const existingUser=await User.findOne({email})
    if(!existingUser){
      return res.status(400).json({
        success:false,
        message:"No User Found"
      })
    }
    const isCorrect=await bcrypt.compare(password,existingUser.password)
    if(!isCorrect){
      return res.status(400).json({
        success:false,
        message:"Wrong Password! Try Again"
      })
    }
    
    if(!existingUser.isVerified){
      return res.status(400).json({
        success:false,
        message:"Please Verify Yourself First"
      })
    }
    const accessToken=jwt.sign({id:existingUser._id},process.env.SECRET_KEY,{expiresIn:'10m'})
    const refreshToken=jwt.sign({id:existingUser._id},process.env.SECRET_KEY,{expiresIn:'10d'})
    existingUser.isLoggedIn=true;
    await existingUser.save()
    return res.status(200).json({
      success:true,
      message:"congrats you logged in",
      accessToken,
      refreshToken
    })
  }
  catch(error){
    return res.status(500).json({
        success:false,
        message:error.message
      })
  }
}

export const logout=async(req,res)=>{
  try{
    const userId=req.id
    await session.deleteMany({userId:userId})
    await User.findByIdAndUpdate(userId,{isLoggedIn:false})
    User.isLoggedIn=false;
    return res.status(200).json({
      success:true,
      message:"LoggedOut Successfully"
    })
  }
  catch(error){
    res.status(500).json({
      success:false,
      message:error.message
    })
  }
}

export const forgotPassword=async(req,res)=>{
  try{
    const {email}=req.body
  if(!email){
    return res.status(400).json({
      success:false,
      message:"Email is Required"
    })
  }
  const user=await User.findOne({email})
  if(!user){
    return res.status(400).json({
      success:false,
      message:"User Not Registerd"
    })
  }
  const otp=Math.floor(100000+Math.random()*900000).toString()
  const otpExpiry= Date.now() + 5 * 60 * 1000;
  user.otp=otp
  user.otpExpiry=otpExpiry
  await user.save()
  await sendOTPmail(email,otp)
  return res.status(200).json({
  success: true,
  message: "OTP sent successfully",
});
  }
  catch(error){
    return res.status(500).json({
      success:false,
      message:error.message
    })
  }
}

export const verifyOTP=async(req,res)=>{
  try{
    const {otp}=req.body
    const {email}=req.params
    if(!otp){
      return res.status(400).json({
        success:false,
        message:"otp is required"
      })
    }
    const user=await User.findOne({email})
    if(!user){
      return res.status(400).json({
        success:false,
        message:"User is Not registered"
      })
    }
    if(!user.otp || !user.otpExpiry){
      return res.status(400).json({
        success:false,
        message:"otp is not generated or already verified"
      })
    }
    if(user.otpExpiry<new Date()){
      return res.status(400).json({
        success:false,
        message:"otp expired"
      })
    }
    if(otp!=user.otp){
      return res.status(400).json({
        success:false,
        message:"Wrong otp"
      })
    }
    user.otp=null
    user.otpExpiry =null
    await user.save()
    res.status(200).json({
      success:true,
      message:"OTP VERIFIED SUCCESSFULLY !!!!!!!!"
    })
  }
  catch(error){
    return res.status(500).json({
      success:false,
      message:error.message
    })
  }
}

export const changePassword=async(req,res)=>{
  const {newPassword,confirmPassword}=req.body
  const {email}=req.params
  const user=await User.findOne({email})
  if(!user){
    return res.status(400).json({
      success:false,
      message:"No User Exists"
    })
  }
  if(!newPassword || !confirmPassword){
    return res.status(400).json({
      success:false,
      message:"All fields are required"
    })
  }
  if(newPassword!=confirmPassword){
    return res.status(400).json({
      success:false,
      message:"Both passwords doesnot match"
    })
  }
  const hashedPassword=await bcrypt.hash(newPassword,10)
  user.password=hashedPassword
  await user.save()
  return res.status(200).json({
    success:true,
    message:"Password changed successfully"
  })
}

export const allUser=async(_,res)=>{
  try{
    const user=await User.find()
    return res.status(200).json({
      success:true,
      user
    })
  }
  catch(error){
    return res.status(500).json({
      success:false,
      message:error.message
    })
  }
}

export const getUserById=async(req,res)=>{
  try{
    const {userId}=req.params
    const user=await User.findById(userId).select("-password -otp -otpExpiry -token")
    if(!user){
      return res.status(400).json({
      success:false,
      message:"User doesnot exist"
      })
    }
    return res.status(200).json({
      success:true,
      user
    })
  }
  catch(error){
    return res.status(500).json({
      success:false,
      message:error.message
    })
  }
}