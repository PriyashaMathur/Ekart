// ForgotPassword.jsx

import React from "react";
import styles from "./ForgotPage.module.css";
import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
const ForgotPassword = () => {
  const [data, setdata] = useState({
    email:""
  })
  const navigate=useNavigate()
  const handleChange=(e)=>{
    const {name,value}=e.target
    setdata((prev)=>({
      ...prev,
      [name]:value
    }))
  }
  const submitHandler=async(e)=>{
    e.preventDefault();
    try{
      const res=await axios.post(`http://localhost:8000/api/v1/user/forgotPassword`,
    data,
    {
      headers:{
        "Content-Type": "application/json",
      },
    })
    console.log(res.data);
    if (res.data.success) {
        toast.success(res.data.message);
        navigate("/otp", { state: { email: data.email } });
      }
    }
    catch(error){
      toast.error(error.response?.data?.message || "Something went wrong"); 
    }
    
  }
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.heading}>Forgot Password?</h1>

        <p className={styles.text}>
          Enter your email and we'll send you OTP.
        </p>

        <form className={styles.form} onSubmit={submitHandler}>
          <input
            type="email"
            placeholder="Enter your email"
            name="email"
            onChange={handleChange}
            className={styles.input}
          />

          <button className={styles.button} type="submit">
            Send OTP
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;