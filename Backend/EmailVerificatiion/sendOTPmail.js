import nodemailer from "nodemailer"
import 'dotenv/config'
import { text } from "express";

export const sendOTPmail=(email,otp)=>{
  const transporter=nodemailer.createTransport({
    service:'gmail',
    auth:{
      user:process.env.MAIL_USER,
      pass:process.env.MAIL_PASS
    }
  });
  const mailConfigurations={
    from:process.env.MAIL_USER,
    to: email,
    subject:'Email Verification',
    text:` ${otp}`
  };
  transporter.sendMail(mailConfigurations,function(error,info){
    if(error) throw Error(error);
    console.log("otp sent successfully");
    console.log(info);
  })

}