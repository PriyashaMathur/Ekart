import React from 'react'
import Styles from './verifypage.module.css'
const VerifyPage = () => {
  return (
    <div className={Styles.verification_container}>
      <div className={Styles.verification_card}>
        <div className={Styles.success_icon}>✓</div>

        <h1>You Have Been Registered Successfully!</h1>

        <p>
          Please click on the verification link sent to your email to verify
          your account.
        </p>

      </div>
    </div>
  )
}

export default VerifyPage