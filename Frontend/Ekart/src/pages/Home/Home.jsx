import React from 'react'
import Navbar from '../../components/NavBar/navbar'
import Styles from "./home.module.css"
const home = () => {
  return (
    <div className={Styles.home}>
      <Navbar />
      <div>
        <p className={Styles.content}>Fresh blooms, timeless beauty delivered to your doorstep.</p>
      </div>
    </div>
  )
}

export default home