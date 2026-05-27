import React, { useState } from "react";
import styles from "./OTPPage.module.css";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
const OTPPage = () => {
  const location = useLocation();

  const email = location.state?.email;
  const navigate = useNavigate();

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const handleSubmit = (e, index) => {
    const value = e.target.value;

    // only numbers allow
    if (isNaN(value)) return;

    const newOtp = [...otp];

    newOtp[index] = value.substring(0, 1);

    setOtp(newOtp);

    // auto focus next input
    if (value && e.target.nextSibling) {
      e.target.nextSibling.focus();
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const finalOtp = otp.join("");

    try {
      const res = await axios.post(
        `http://localhost:8000/api/v1/user/verifyOTP/${email}`,
        { otp: finalOtp },
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      if (res.data.success) {
        toast.success(res.data.message);
        localStorage.setItem("resetEmail", email);
        navigate("/changePassword");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1>OTP Verification</h1>

        <p>Enter the 6-digit code sent to your email</p>

        <form onSubmit={submitHandler}>
          <div className={styles.otpBox}>
            {otp.map((digit, index) => (
              <input
                key={index}
                type="text"
                maxLength="1"
                value={digit}
                onChange={(e) => handleSubmit(e, index)}
              />
            ))}
          </div>

          <button type="submit">Verify OTP</button>
        </form>
      </div>
    </div>
  );
};

export default OTPPage;
