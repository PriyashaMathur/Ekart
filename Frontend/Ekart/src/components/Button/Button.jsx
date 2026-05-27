import React from 'react'
import Styles from "./button.module.css"
const Button = (props) => {
  return (
    <div>
      <button className={Styles.btn} onClick={props.onClick} type="submit" >{props.text}</button>
    </div>
  )
}

export default Button