import mongoose from "mongoose";
import {User} from './userModel.js'
import { Timestamp } from "mongodb"
const sessionSchema=new mongoose.Schema({
  userId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'User'
  }
},{timeStamps:true})
export const session=mongoose.model('Session',sessionSchema)