import React, { useState } from "react";
import Styles from "./login.module.css";
import Button from "../../components/Button/Button";
import axios from "axios";
import bgImage from "../../images/pastelimage.avif";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
const Login = () => {
  const navigate=useNavigate()
  const [formData, setformData] = useState({
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setformData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const submitHandler = async (e) => {
    e.preventDefault();
    console.log("clicked")
    console.log(formData)
    try {
      const res = await axios.post(
        `http://localhost:8000/api/v1/user/login`,
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );
      
      if (res.data.success) {
        localStorage.setItem(
      "accessToken",
      res.data.accessToken
   );

   localStorage.setItem(
      "refreshToken",
      res.data.refreshToken
   );
        toast.success(res.data.message);
        navigate("/");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className={Styles.completePage}>
      <form onSubmit={submitHandler}>
        <div className={Styles.content}>
          <p>Hello!! Welcome Back</p>
          <div className={Styles.inputs}>
            <input
              type="text"
              placeholder="Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
            <input
              type="password"
              placeholder="Password"
              name="password"
              value={formData.password}
              onChange={handleChange}
            />
            <Link to="/forgot">Forgot password ?</Link>
          </div>
          <Button text="Login"/>
        </div>
        <div className={Styles.imageHolder}>
          <img src={bgImage} alt="Image" />
        </div>
      </form>
    </div>
  );
};

export default Login;
