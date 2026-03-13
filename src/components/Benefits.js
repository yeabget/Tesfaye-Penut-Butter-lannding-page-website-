import React from 'react'
import { FaBolt } from "react-icons/fa";
import { FaShieldAlt } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { FaGlobe } from "react-icons/fa";
import Button from './Button';
export default function Benefits() {
  return (
    <div className="feature">
<div className='features'>
      <div className="card">
        <FaBolt className="icon" />
        <h3>Energy Boost</h3>
        <p>Packed with healthy fats and protein to keep you fueled all day long.</p>
      </div>

      <div className="card">
        <FaShieldAlt className="icon" />
        <h3>No Additives</h3>
        <p>We never use palm oil, refined sugars, or artificial preservatives.</p>
      </div>

      <div className="card">
        <FaHeart className="icon" />
        <h3>Heart Healthy</h3>
        <p>Rich in monounsaturated fats that support cardiovascular wellness.</p>
      </div>

      <div className="card">
        <FaGlobe className="icon" />
        <h3>Ethically Sourced</h3>
        <p>We work directly with local farmers to ensure fair trade practices.</p>
      </div>
</div>
<div className='bottom'>
<h1>Ready to Taste the Difference?</h1>
<p>Order today and get free shipping on your first variety pack. Your mornings will never be the same.</p>
<Button text="Shop the collection"  style={{
        backgroundColor: "#6b3b04" ,
        color: "white",
        padding: "12px 30px",
        borderRadius: "8px",
        border: "none",
        fontSize: "16px",
        cursor: "pointer",
        marginBottom:"30px",
         boxShadow: "0px 5px 15px rgba(0,0,0,0.5)",
        transition: "0.3s"
      }}/>
</div>
    </div>

  )
}
