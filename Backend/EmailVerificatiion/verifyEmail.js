import nodemailer from "nodemailer"
import 'dotenv/config'
import { text } from "express";

export const verifyEmail=(token,email)=>{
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
    text:`Hi there ! You have recently visited our website..please follow the given link to verify you email http://localhost:5173/verify/${token}`
  };
  transporter.sendMail(mailConfigurations,function(error,info){
    if(error) throw Error(error);
    console.log("Email sent successfully");
    console.log(info);
  })

}