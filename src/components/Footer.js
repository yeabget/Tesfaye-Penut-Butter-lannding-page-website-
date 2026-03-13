import React from 'react'
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import logo from "../components/asset/tesf-log.png";
import Button from './Button';
export default function Footer() {
  return (
    <div className='footer-container'>
        <div className='footer'>
      <div className='note-footer'>
<img src={logo}/>
<p>Crafting premium nut butters since 2010. Our mission is to provide healthy, delicious energy for the modern lifestyle.</p>
      </div>
      <div>
        <h3>Quick Links</h3>
        <ul>
            <li><a>Our Story</a></li>
            <li><a >Shop All</a></li>
            <li><a>Wholesale</a></li>
            <li><a>Shipping Info</a></li>
        </ul>
      </div>
      <div className="contact-info">
<h3>Get in touch</h3>
      <p>
        <FaEnvelope className="icons" /> info@tesfaye.com
      </p>

      <p>
        <FaPhoneAlt className="icons" /> +251 912 345 678
      </p>

      <p>
        <FaMapMarkerAlt className="icons" /> Addis Ababa, Ethiopia
      </p>

    </div>
    <div>
        <h3>Newsletter</h3>
        <input/>
        <Button text="subscribe" style={{
        backgroundColor: "#bb8104",
        color: "white",
        padding: "12px 30px",
        borderRadius: "8px",
        border: "none",
        fontSize: "16px",
        width:"100%",
        cursor: "pointer",
         boxShadow: "0px 5px 15px rgba(0,0,0,0.35)",
        transition: "0.3s"
      }}/>
    </div>
   
   
    </div>
     <p className='copyright'>&copy; 2024 Tesfaye Peanut Butter Company. All rights reserved.</p>
     </div>
  )
}
