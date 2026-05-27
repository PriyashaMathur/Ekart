import React, { useEffect } from "react";
import styles from "./verified.module.css";
import { useNavigate,useParams} from "react-router-dom";
import axios from "axios";
import { useState} from "react";

const Verified = () => {
  const {token}=useParams()
  const [status, setstatus] = useState("Verifying...")
  const navigate = useNavigate();

  const verifyEmail=async()=>{
    try{
    const res=await axios.post(`http://localhost:8000/api/v1/user/verify`,{},{
      headers:{
        Authorization:`Bearer ${token}`
      }
    })
    if(res.data.success){
      setstatus('Email Verified Successfully')
      setTimeout(()=>{
        navigate('/login')
      },2000);
      
    }
  }
  catch(error){
    setstatus('Verification Failed')
  }
  }
  useEffect(()=>{
    verifyEmail()
  },[token])
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        
        <div className={styles.icon}>
          ✓
        </div>

        <h1>{status}</h1>

        <p>
          Your account has been successfully verified. 
          You can now login and continue exploring the website.
        </p>

        <button
          className={styles.button}
          onClick={() => navigate("/login")}
        >
          Go To Login
        </button>

      </div>
    </div>
  );
};

export default Verified;