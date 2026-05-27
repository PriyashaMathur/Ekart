import React, { useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import BuyFLowers from "./pages/BuyFlowers/BuyFLowers";
import Description from "./pages/DescriptionPage/Description";
import AddToCart from "./pages/AddToCart/AddToCart";
import VerifyPage from "./pages/VerifyPage/VerifyPage";
import Verified from "./pages/Verified/Verified";
import ForgotPassword from "./pages/ForgotPage/ForgotPage";
import OTPPage from "./pages/OTPPage/OTPPage";
import ChangePassword from "./pages/ChangePassword/ChangePassword";
const App = () => {
  const [cart, setCart] = useState([]);
  const [totalPrice, settotalPrice] = useState(0);
  function addToCart(flower) {
    const updatedCart = [...cart, flower];
    setCart(updatedCart);

    let total = 0;

    updatedCart.map((item) => (total = total + item.price));

    settotalPrice(total);
  }
  function removeFromCart(id) {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);

    let total = 0;

    updatedCart.map((item) => (total = total + item.price));

    settotalPrice(total);
  }
  function price() {
    let price = 0;
    cart.map((flower) => (price = price + flower.price));
    settotalPrice(price);
  }
  function handleCartAccess(flower,addToCart){
    const token=localStorage.getItem("accessToken");
    if(!token){
      toast.error("Please login first")
      return;
    }
    addToCart(flower);
    toast.success("Added to Cart")
  }
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/register",
      element: <Register />,
    },
    {
      path: "/buy-flowers",
      element: <BuyFLowers addToCart={addToCart} handleCartAccess={handleCartAccess}/>,
    },
    {
      path: "/description/:id",
      element: <Description addToCart={addToCart} />,
    },
    {
      path: "/cart",
      element: (
        <AddToCart
          cart={cart}
          removeFromCart={removeFromCart}
          totalPrice={totalPrice}
        />
      ),
    },
    {
      path: "/verifyPage",
      element: <VerifyPage />,
    },
    {
      path: "/verify/:token",
      element: <Verified />,
    },
    {
      path: "/forgot",
      element: <ForgotPassword />,
    },
    {
      path: "/otp",
      element: <OTPPage />,
    },
    {
      path: "/changePassword",
      element: <ChangePassword />,
    },
   
  ]);

  console.log(cart);

  return <RouterProvider router={router} />;
};

export default App;
