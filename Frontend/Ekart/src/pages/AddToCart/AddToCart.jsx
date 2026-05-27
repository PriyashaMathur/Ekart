import React from 'react'
import Styles from "./AddToCart.module.css"
import CartItem from "../../components/CartItem/CartItem"
const AddToCart = (props) => {
  return (
    <div>
      <h1>CART PAGE</h1>
      <div>
        {
        props.cart.map((item,index)=>(
          <CartItem
          key={index}
          id={item.id}
          name={item.name}
          image={item.image}
          price={item.price}
          removeFromCart={props.removeFromCart}
          />
        ))
      }
      </div>
      <div>
        <p>Total Price:{props.totalPrice}</p>
      </div>
    </div>
  )
}

export default AddToCart