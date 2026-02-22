import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'
const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
          <img src={assets.logo} alt=""/>
          <p>For example, if you send a reservation update to customers, you can add a simple “reply C to confirm” to ensure that the customer keeps up with the reservation, or add “ reply R to reschedule” to allow customers to reschedule their reservation if needed. 

</p>
          <div className="footer-social-icons">
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
            <img src={assets.linkedin_icon} alt="" />

          </div>
        </div>

        <div className="footer-content-center">
            <h2>COMPANY</h2>
            <ul>
              <li>Home</li>
              <li>About</li>
              <li>Delivery</li>
              <li>Privacy policy</li>
            </ul>
        </div>
        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>+1-212-456-7890</li>
            <li>contact@tomato.com</li>
          </ul>

        </div>
        </div>      
        <hr/>
        <p className="footer-copyright">Copyright 2024 Tomato.com-All Right Reserved </p>
    </div>
  )
}

export default Footer
