import React from 'react'
import Styles from "./CartItem.module.css"
import image from "../../images/lily.avif"
import { useState } from 'react'

const CartItem = (props) => {
  const currPrice=500;
  const [value, setvalue] = useState(1)
  const [price, setprice] = useState(props.price)
  function add(){
    setvalue(value+1);
    const curr=price+currPrice
    setprice(curr);
  }
  function subtract(){
    if(value==1) return;
    setvalue(value-1);
    const curr=price-currPrice
    setprice(curr);
  }
  return (
    <div className={Styles.component}>
      <div className={Styles.imageHolder}>
        <img src={props.image} alt="" />
      </div>
      <div>
        <p>{props.name}</p>
      </div>
      <div className={Styles.rangeBar}>
        <button onClick={add}>+</button>
        <span> {value} </span>
        <button onClick={subtract}>-</button>
      </div>
      <div>
        <p>{"₹"+price}</p>
      </div>
      <div><button onClick={()=>{
        props.removeFromCart(props.id)
      }}>❌</button></div>
    </div>
  )
}

export default CartItem