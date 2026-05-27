// ChangePassword.jsx

import React from "react";
import styles from "./ChangePassword.module.css";
import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
const ChangePassword = () => {
  const email = localStorage.getItem("resetEmail");
  const navigate = useNavigate();
  const [data, setdata] = useState({
    newPassword: "",
    confirmPassword: "",
  });
  const handleSubmit = (e) => {
    const { name, value } = e.target;
    setdata(() => ({
      ...data,
      [name]: value,
    }));
  };
  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        `http://localhost:8000/api/v1/user/changePassword/${email}`,
        data,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1>Change Password</h1>
        <p>Create a new password for your account</p>

        <form onSubmit={submitHandler}>
          <div className={styles.inputBox}>
            <input
              type="text"
              placeholder="Enter New Password"
              name="newPassword"
              onChange={handleSubmit}
            />

            <input
              type="password"
              placeholder="Confirm Password"
              name="confirmPassword"
              onChange={handleSubmit}
            />
          </div>

          <button type="submit">Update Password</button>
        </form>
      </div>
    </div>
  );
};

export default ChangePassword;
