import React from "react";
import Button from "../../components/Button/Button";
import Styles from "./register.module.css";
import bgImage from "../../images/pastelimage.avif";
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import toast, { Toaster } from 'react-hot-toast';
import axios from 'axios'
const Register = () => {
  const navigate=useNavigate()
  const [formData, setformData] = useState({
    firstName:"",
    lastName:"",
    email:"",
    password:""
  })
  const handleChange=(e)=>{
    const {name,value}=e.target
    setformData((prev)=>({
      ...prev,[name]:value,
    })) 
  }
  const submitHandler=async(e)=>{
    e.preventDefault()
    try{
      const res=await axios.post(`http://localhost:8000/api/v1/user/register`,formData,{
        headers:{
          "Content-Type":"application/json"
        }
      })
      console.log(res.data)
      if(res.data.success){
        toast.success(res.data.message)
        navigate('/verifyPage')
      }
    }
    catch(error){
       toast.error(
      error.response?.data?.message || "Something went wrong"
   )
    }
  }
  return (
    <div className={Styles.completePage}>
      <form action="" onSubmit={submitHandler} >
        <div className={Styles.content}>
          <p>Register</p>
          <div className={Styles.inputs}>
            <div className={Styles.inputBox}>
              <label>First Name :</label>
              <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="Enter your First Name" />
            </div>
            <div className={Styles.inputBox}>
              <label>Last Name :</label>
              <input type="text" name="lastName" value={formData.lastName} onChange={handleChange}   placeholder="Enter your Last Name" />
            </div>
            <div className={Styles.inputBox}>
              <label>Email :</label>
              <input type="text" placeholder="Enter your Email" name="email" value={formData.email} onChange={handleChange} />
            </div>
            <div className={Styles.inputBox}>
              <label>Password :</label>
              <input type="password" placeholder="Enter your Password"  name="password" value={formData.password} onChange={handleChange} />
            </div>
          </div>
          <Button text="Register" />
        </div>
        <div className={Styles.imageHolder}>
          <img src={bgImage} alt="Image" />
        </div>
      </form>
    </div>
  );
};

export default Register;
