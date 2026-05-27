import React from "react";
import Styles from "./navbar.module.css";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
const Navbar = () => {
  const navigate=useNavigate()
  const logoutHandler=async()=>{
    try{
      const token = localStorage.getItem(
         "accessToken"
      );
      const res=await axios.post("http://localhost:8000/api/v1/user/logout",{},
        {
            headers:{
               Authorization: `Bearer ${token}`
            }
         }
      );
      if(res.data.success){

        localStorage.removeItem(
            "accessToken"
         );

         localStorage.removeItem(
            "refreshToken"
         );

         toast.success(res.data.message);

         navigate("/login");
      }
    }
    catch(error){
      toast.error(
      error.response?.data?.message || "Something went wrong"
    );
    }  
  }
  return (
    <div>
      <div className={Styles.navbar}>
        <div className={Styles.components}>
          <Link to="/buy-flowers">Buy Flowers</Link>
          <Link to="/">FAQ</Link>
          <Link to="/">About</Link>
        </div>
        <div className={Styles.components}>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link onClick={logoutHandler}>Logout</Link>
          <Link to="/cart">Cart</Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
